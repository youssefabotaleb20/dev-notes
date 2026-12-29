/** Runs a visitor's JavaScript in a worker, away from the page, and returns what it logged. */

const LIMIT_MS = 3000;

/** Runs inside the worker. It's turned into text, so it can't use anything outside itself. */
function setup() {
  const show = (value: unknown, depth = 0, seen: unknown[] = []): string => {
    if (typeof value === 'string') return depth ? `'${value}'` : value;
    if (typeof value === 'bigint') return `${value}n`;
    if (typeof value === 'function') return value.name ? `[Function: ${value.name}]` : '[Function (anonymous)]';
    if (Object.is(value, -0)) return '-0';
    if (typeof value !== 'object' || value === null) return String(value);
    if (value instanceof Error) return `${value.name}: ${value.message}`;
    if (value instanceof Date) return value.toISOString();
    if (value instanceof RegExp) return String(value);
    if (value instanceof Promise) return 'Promise';
    if (seen.includes(value)) return '[Circular]';
    const inner = (item: unknown) => show(item, depth + 1, [...seen, value]);
    const list = (items: string[], open: string, close: string) =>
      items.length ? `${open} ${items.join(', ')} ${close}` : open + close;
    if (Array.isArray(value)) return list(Array.from(value, inner), '[', ']');
    if (value instanceof Set) return `Set(${value.size}) ${list([...value].map(inner), '{', '}')}`;
    if (value instanceof Map) {
      return `Map(${value.size}) ${list([...value].map(([k, v]) => `${inner(k)} => ${inner(v)}`), '{', '}')}`;
    }
    const name = value.constructor?.name;
    const prefix = name && name !== 'Object' ? `${name} ` : '';
    return prefix + list(Object.entries(value).map(([k, v]) => `${k}: ${inner(v)}`), '{', '}');
  };
  const send = (...values: unknown[]) => postMessage(values.map((value) => show(value)).join(' '));
  Object.assign(console, { log: send, info: send, warn: send, error: send });
  addEventListener('unhandledrejection', (e) => send('Uncaught', e.reason));
}

export function runJs(code: string): Promise<string[]> {
  const source = `(${setup})();\nawait (async () => {})();\n${code}\n;postMessage({ done: true });`;
  const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
  const worker = new Worker(url, { type: 'module' });
  const lines: string[] = [];

  return new Promise((resolve) => {
    const finish = (extra?: string) => {
      clearTimeout(limit);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(extra ? [...lines, extra] : lines);
    };
    const limit = setTimeout(() => finish(`Stopped after ${LIMIT_MS / 1000} seconds.`), LIMIT_MS);
    worker.onmessage = ({ data }) => {
      // The code has run, but its timers may not have. Give them a moment.
      if (typeof data === 'object') setTimeout(finish, 600);
      else lines.push(data);
    };
    worker.onerror = (e) => finish(e.message || "This code couldn't start. Check it for a syntax error.");
  });
}
