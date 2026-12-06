-- RUN THIS ONCE in D1 -> Console. Keeps all your data.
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
('Class 9 – 10 · Arts & Commerce','Class 9 – 10','All subjects · Saturday – Thursday',1300,1100,4),
('Class 9 – 10 · Science','Class 9 – 10','All subjects · Saturday – Thursday',1500,1200,5))
WHERE NOT EXISTS (SELECT 1 FROM fee_plans);
