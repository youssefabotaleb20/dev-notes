import initSqlJs, { type Database } from 'sql.js';
import clinic from './clinic.sql?raw';

let engine: ReturnType<typeof initSqlJs> | undefined;

/** A new copy of the practice database, in memory. The engine is downloaded once, on first use. */
export async function openClinic(locateFile?: (file: string) => string): Promise<Database> {
  engine ??= initSqlJs({ locateFile });
  try {
    const db = new (await engine).Database();
    db.run('PRAGMA foreign_keys = ON');
    db.run(clinic);
    return db;
  } catch (err) {
    engine = undefined; // a failed download can be tried again
    throw err;
  }
}
