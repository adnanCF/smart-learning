-- RUN THIS ONCE on your existing database (D1 -> Console). It keeps all your data.
ALTER TABLE students ADD COLUMN photo TEXT;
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
('Suriya Akter','BSc in Textile Engineering (WPE)','Gopalganj Textile Engineering College',4))
WHERE NOT EXISTS (SELECT 1 FROM teachers);
