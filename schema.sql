-- Safe to run more than once: it never drops or overwrites existing data.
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
CREATE TABLE IF NOT EXISTS files (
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
INSERT INTO teachers (name,degree,institute,sort_order)
SELECT column1,column2,column3,column4 FROM (VALUES
('Rahadur Rahman Ricky','BSc in Textile Engineering (WPE)','Gopalganj Textile Engineering College',1),
('Sourav Mondal','BSc in Textile Engineering (WPE)','Gopalganj Textile Engineering College',2),
('Al Hasnat Adnan Chowdhury','BSc in Textile Engineering (WPE)','Gopalganj Textile Engineering College',3),
('Suriya Akter','BSc in Textile Engineering (WPE)','Gopalganj Textile Engineering College',4)
) WHERE NOT EXISTS (SELECT 1 FROM teachers);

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
('Class 10 Arts','All subjects','Saturday – Thursday','4:00 PM – 5:30 PM','Evening','Intensive and exam-focused. Revision and model tests in History, Geography, Civics and Economics for SSC success.',9)
) WHERE NOT EXISTS (SELECT 1 FROM batches);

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
('Class 10 Arts','Class 10 Arts','All subjects · Saturday – Thursday',1300,1100,7)
) WHERE NOT EXISTS (SELECT 1 FROM fee_plans);

CREATE INDEX IF NOT EXISTS idx_results_student ON results(student_id);
CREATE INDEX IF NOT EXISTS idx_files_class ON files(class);

CREATE TABLE IF NOT EXISTS features (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  classes TEXT NOT NULL DEFAULT 'all',
  title TEXT NOT NULL,
  title_bn TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  details_bn TEXT NOT NULL DEFAULT '',
  emoji TEXT NOT NULL DEFAULT '✨',
  special INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  image TEXT,
  updated INTEGER NOT NULL DEFAULT 0
);

INSERT INTO features (classes,title,title_bn,details,details_bn,emoji,special,sort_order,image,updated)
SELECT column1,column2,column3,column4,column5,column6,column7,column8,column9,column10 FROM (VALUES
('5','Primary Scholarship Exam preparation','','Focused, step-by-step preparation with realistic demo exams for the Primary Scholarship Exam, so students face it with confidence.','','🏆',1,10,'/images/c5-scholarship-1000.webp',0),
('5','Class Six admission exam preparation','','Smart, thorough preparation with timed demo exams for the Class Six school admission exam, so students are ready for the school they dream of.','','🏫',1,20,'/images/c5-class6-admission-1000.webp',0),
('all','Weekly & monthly exams','','Regular tests with a merit position for every student.','','📝',0,30,'/images/c5-exams-1000.webp',0),
('5','Online lecture sheets','','Lecture sheets and exam papers for {class} in the student portal.','','💻',0,40,'/images/c5-lecture-sheets-1000.webp',0),
('4,6,7,8,9-science,9-arts,10-science,10-arts','Online lecture sheets','','Lecture sheets and exam papers for {class} in the student portal.','','💻',0,40,NULL,0),
('all','Parent updates','','Check results and monthly fee status anytime.','','👨‍👩‍👧',0,50,'/images/c5-parent-updates-1000.webp',0),
('5','Home tutor option','','Skilled, trustworthy home tutors for {class}. Call to request.','','🏠',0,60,'/images/c5-home-tutor-1000.webp',0),
('4,6,7,8,9-science,9-arts,10-science,10-arts','Home tutor option','','Skilled, trustworthy home tutors for {class}. Call to request.','','🏠',0,60,NULL,0)
) WHERE NOT EXISTS (SELECT 1 FROM features);

CREATE TABLE IF NOT EXISTS why_cards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  title_bn TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  details_bn TEXT NOT NULL DEFAULT '',
  image TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  updated INTEGER NOT NULL DEFAULT 0
);

INSERT INTO why_cards (title,title_bn,details,details_bn,image,sort_order,active,updated)
SELECT column1,column2,column3,column4,column5,column6,column7,column8 FROM (VALUES
('All subjects','সকল বিষয়','Taught by trained engineering graduates, from Class 4 to 10.','','/images/why-subjects.jpg',10,1,0),
('Fixed timings','নির্ধারিত সময়সূচী','Saturday to Thursday, with a set time for every class.','','/images/why-timings.jpg',20,1,0),
('Regular exams','নিয়মিত পরীক্ষা','Weekly and monthly exams, with a merit position for every student.','','/images/why-exams.jpg',30,1,0),
('Online lecture sheets','অনলাইন লেকচার শিট','Lecture sheets and exam papers for your class, anytime.','','/images/why-lecture-v2.jpg',40,1,0),
('Parent updates','অভিভাবকদের সাথে সংযোগ','Check results and monthly fee status anytime.','','/images/why-parents.jpg',50,1,0),
('Affordable fees','সাশ্রয়ী বেতন','Low monthly fees with a running offer.','','/images/why-fees-v2.jpg',60,1,0)
) WHERE NOT EXISTS (SELECT 1 FROM why_cards);

CREATE TABLE IF NOT EXISTS hero_slides (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  image TEXT,
  alt TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  updated INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT ''
);

INSERT INTO hero_slides (image,alt,sort_order,active,updated)
SELECT column1,column2,column3,column4,column5 FROM (VALUES
('/images/slide-1.jpg','SMART LEARNING coaching centre in Gopalganj – admission open for Class 4 to 10',10,1,0),
('/images/slide-2.jpg','A SMART LEARNING teacher explaining a lesson in class',20,1,0),
('/images/slide-3.jpg','Students taking weekly and monthly exams',30,1,0),
('/images/slide-4.jpg','A skilled and trustworthy home tutor guiding a student',40,1,0)
) WHERE NOT EXISTS (SELECT 1 FROM hero_slides);

CREATE TABLE IF NOT EXISTS admissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  father TEXT NOT NULL,
  mother TEXT NOT NULL,
  class TEXT NOT NULL,
  institution TEXT NOT NULL,
  mobile TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  address TEXT NOT NULL,
  pay_method TEXT NOT NULL,
  pay_ref TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL,
  fee INTEGER NOT NULL DEFAULT 0,
  note TEXT NOT NULL DEFAULT '',
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL,
  paid_at INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS login_attempts (
  key TEXT PRIMARY KEY,
  n INTEGER NOT NULL,
  reset INTEGER NOT NULL
);
