-- The practice database: a small version of Cedar Clinic's tables, with made-up people.
CREATE TABLE doctors (
  id INTEGER PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  specialty VARCHAR(40) NOT NULL,
  slot_minutes INTEGER NOT NULL DEFAULT 30
);

CREATE TABLE patients (
  id INTEGER PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  phone VARCHAR(20)
);

CREATE TABLE appointments (
  id INTEGER PRIMARY KEY,
  doctor_id INTEGER NOT NULL,
  patient_id INTEGER NOT NULL,
  day DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  status VARCHAR(12) NOT NULL DEFAULT 'booked',
  FOREIGN KEY (doctor_id) REFERENCES doctors (id),
  FOREIGN KEY (patient_id) REFERENCES patients (id)
);

INSERT INTO doctors (id, name, specialty, slot_minutes) VALUES
  (1, 'Mona Hassan', 'Dentistry', 30),
  (2, 'Karim Nabil', 'Dermatology', 20),
  (3, 'Salma Adel', 'Dentistry', 45),
  (4, 'Tarek Fouad', 'Cardiology', 30);

INSERT INTO patients (id, name, phone) VALUES
  (1, 'Omar', '0100 000 0001'),
  (2, 'Lina', NULL),
  (3, 'Sara', '0100 000 0003'),
  (4, 'Youssra', '0100 000 0004'),
  (5, 'Adam', NULL);

INSERT INTO appointments (id, doctor_id, patient_id, day, start_time, end_time, status) VALUES
  (1, 1, 1, '2027-01-04', '09:00:00', '09:30:00', 'completed'),
  (2, 1, 2, '2027-01-04', '09:30:00', '10:00:00', 'no_show'),
  (3, 2, 3, '2027-01-04', '10:00:00', '10:20:00', 'completed'),
  (4, 3, 4, '2027-01-04', '11:00:00', '11:45:00', 'cancelled'),
  (5, 1, 3, '2027-01-05', '09:00:00', '09:30:00', 'booked'),
  (6, 1, 4, '2027-01-05', '10:00:00', '10:30:00', 'booked'),
  (7, 2, 1, '2027-01-05', '09:20:00', '09:40:00', 'booked'),
  (8, 2, 2, '2027-01-05', '10:00:00', '10:20:00', 'cancelled'),
  (9, 3, 1, '2027-01-06', '12:00:00', '12:45:00', 'booked'),
  (10, 1, 1, '2027-01-06', '09:00:00', '09:30:00', 'booked');
