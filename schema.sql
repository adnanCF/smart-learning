CREATE TABLE IF NOT EXISTS students (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  class TEXT NOT NULL,
  batch TEXT NOT NULL,
  guardian_phone TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  photo TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS results (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id TEXT NOT NULL,
  exam_name TEXT NOT NULL,
  marks REAL NOT NULL,
  total REAL NOT NULL,
  merit_position TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS fees (
  student_id TEXT NOT NULL,
  year INTEGER NOT NULL,
  month INTEGER NOT NULL,
  status TEXT NOT NULL,
  PRIMARY KEY (student_id, year, month)
);
CREATE TABLE IF NOT EXISTS notices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
DROP TABLE IF EXISTS files;
CREATE TABLE files (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  class TEXT NOT NULL,
  type TEXT NOT NULL,
  file_id TEXT NOT NULL,
  file_date TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS teachers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  degree TEXT,
  institute TEXT,
  photo TEXT,
  sort_order INTEGER DEFAULT 0
);
INSERT INTO teachers (name,degree,institute,sort_order) VALUES
('Rahadur Rahman Ricky','BSc in Textile Engineering (WPE)','Gopalganj Textile Engineering College',1),
('Sourav Mondal','BSc in Textile Engineering (WPE)','Gopalganj Textile Engineering College',2),
('Al Hasnat Adnan Chowdhury','BSc in Textile Engineering (WPE)','Gopalganj Textile Engineering College',3),
('Suriya Akter','BSc in Textile Engineering (WPE)','Gopalganj Textile Engineering College',4);

CREATE TABLE IF NOT EXISTS batches (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  subjects TEXT,
  days TEXT,
  time TEXT,
  shift TEXT,
  description TEXT,
  sort_order INTEGER DEFAULT 0
);

INSERT INTO batches (title,subjects,days,time,shift,description,sort_order)
SELECT column1,column2,column3,column4,column5,column6,column7 FROM (VALUES
('Class 4','All subjects','Saturday – Thursday','7:00 AM – 8:15 AM','Morning','Gentle, playful and caring. A joyful start that builds curiosity and confident reading, writing and number skills.',1),
('Class 5','All subjects','Saturday – Thursday','7:00 AM – 8:15 AM','Morning','Encouraging and engaging. Strengthens basics and builds a steady habit of daily study.',2),
('Class 6','All subjects','Saturday – Thursday','8:15 AM – 9:30 AM','Morning','Supportive and structured. Helps students move smoothly into higher-level subjects with clear concepts.',3),
('Class 7','All subjects','Saturday – Thursday','8:15 AM – 9:30 AM','Morning','Focused and practical. Sharpens understanding, problem-solving and independent thinking.',4),
('Class 8','All subjects','Saturday – Thursday','4:00 PM – 5:15 PM','Evening','Disciplined and thorough. Builds strong foundations with regular tests and careful feedback.',5),
('Class 9 Science','All subjects','Saturday – Thursday','5:15 PM – 6:30 PM','Evening','Rigorous and goal-oriented. Deepens Physics, Chemistry, Biology and Higher Math for the SSC years.',6),
('Class 9 Arts','All subjects','Saturday – Thursday','5:15 PM – 6:30 PM','Evening','Rigorous and goal-oriented. Builds strong understanding in History, Geography, Civics and Economics for the SSC years.',7),
('Class 10 Science','All subjects','Saturday – Thursday','4:00 PM – 5:30 PM','Evening','Intensive and exam-focused. Revision and model tests in Physics, Chemistry, Biology and Higher Math for SSC success.',8),
('Class 10 Arts','All subjects','Saturday – Thursday','4:00 PM – 5:30 PM','Evening','Intensive and exam-focused. Revision and model tests in History, Geography, Civics and Economics for SSC success.',9))
;

CREATE TABLE IF NOT EXISTS fee_plans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  group_key TEXT,
  note TEXT,
  regular INTEGER NOT NULL,
  offer INTEGER NOT NULL,
  sort_order INTEGER DEFAULT 0
);

INSERT INTO fee_plans (title,group_key,note,regular,offer,sort_order)
SELECT column1,column2,column3,column4,column5,column6 FROM (VALUES
('Class 4 – 5','Class 4 – 5','All subjects · Saturday – Thursday',1000,800,1),
('Class 6 – 7','Class 6 – 7','All subjects · Saturday – Thursday',1100,900,2),
('Class 8','Class 8','All subjects · Saturday – Thursday',1200,1000,3),
('Class 9 Science','Class 9 Science','All subjects · Saturday – Thursday',1500,1200,4),
('Class 9 Arts','Class 9 Arts','All subjects · Saturday – Thursday',1300,1100,5),
('Class 10 Science','Class 10 Science','All subjects · Saturday – Thursday',1500,1200,6),
('Class 10 Arts','Class 10 Arts','All subjects · Saturday – Thursday',1300,1100,7));

CREATE INDEX IF NOT EXISTS idx_results_student ON results(student_id);
CREATE INDEX IF NOT EXISTS idx_files_class ON files(class);
