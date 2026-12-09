-- Run ONCE in Cloudflare → D1 → your database → Console.
-- Adds the editable "What students get" features (safe to run again: it only fills an empty table).

CREATE TABLE IF NOT EXISTS features (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  classes TEXT NOT NULL DEFAULT 'all',      -- 'all' or comma list: 4,5,6,7,8,9-science,9-arts,10-science,10-arts
  title TEXT NOT NULL,
  title_bn TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  details_bn TEXT NOT NULL DEFAULT '',
  emoji TEXT NOT NULL DEFAULT '✨',
  special INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  image TEXT,                                -- image path (/images/...) or uploaded data URL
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
