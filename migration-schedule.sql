-- RUN THIS ONCE in D1 -> Console. Keeps all your data.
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
('Class 9','All subjects','Saturday – Thursday','5:15 PM – 6:30 PM','Evening','Rigorous and goal-oriented. Deepens every subject and prepares students for the SSC years.',6),
('Class 10','All subjects','Saturday – Thursday','4:00 PM – 5:30 PM','Evening','Intensive and exam-focused. Revision, model tests and personal guidance for SSC success.',7))
WHERE NOT EXISTS (SELECT 1 FROM batches);
