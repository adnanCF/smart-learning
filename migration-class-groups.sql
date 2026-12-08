-- Run ONCE in Cloudflare → D1 → your database → Console.
-- Turns "Class 9" and "Class 10" into Science / Arts classes, removes Commerce.

-- 1) Batches (schedule): Class 9 -> Class 9 Science (+ new Class 9 Arts), same for Class 10
UPDATE batches SET title='Class 9 Science', sort_order=6,
  description='Rigorous and goal-oriented. Deepens Physics, Chemistry, Biology and Higher Math for the SSC years.'
  WHERE title='Class 9';
INSERT INTO batches (title,subjects,days,time,shift,description,sort_order)
  SELECT 'Class 9 Arts',subjects,days,time,shift,
  'Rigorous and goal-oriented. Builds strong understanding in History, Geography, Civics and Economics for the SSC years.',7
  FROM batches WHERE title='Class 9 Science';
UPDATE batches SET title='Class 10 Science', sort_order=8,
  description='Intensive and exam-focused. Revision and model tests in Physics, Chemistry, Biology and Higher Math for SSC success.'
  WHERE title='Class 10';
INSERT INTO batches (title,subjects,days,time,shift,description,sort_order)
  SELECT 'Class 10 Arts',subjects,days,time,shift,
  'Intensive and exam-focused. Revision and model tests in History, Geography, Civics and Economics for SSC success.',9
  FROM batches WHERE title='Class 10 Science';

-- 2) Fee plans: remove the old 9-10 plans, add four separate ones (change the prices later in the admin panel)
DELETE FROM fee_plans WHERE title IN ('Class 9 – 10 · Arts & Commerce','Class 9 – 10 · Science');
INSERT INTO fee_plans (title,group_key,note,regular,offer,sort_order) VALUES
('Class 9 Science','Class 9 Science','All subjects · Saturday – Thursday',1500,1200,4),
('Class 9 Arts','Class 9 Arts','All subjects · Saturday – Thursday',1300,1100,5),
('Class 10 Science','Class 10 Science','All subjects · Saturday – Thursday',1500,1200,6),
('Class 10 Arts','Class 10 Arts','All subjects · Saturday – Thursday',1300,1100,7);

-- 3) Lecture sheets / exam papers uploaded for class 9 or 10: copy them to both groups, then remove the old ones
INSERT INTO files (title,class,type,file_id,file_date) SELECT title,'9 Science',type,file_id,file_date FROM files WHERE class='9';
INSERT INTO files (title,class,type,file_id,file_date) SELECT title,'9 Arts',type,file_id,file_date FROM files WHERE class='9';
INSERT INTO files (title,class,type,file_id,file_date) SELECT title,'10 Science',type,file_id,file_date FROM files WHERE class='10';
INSERT INTO files (title,class,type,file_id,file_date) SELECT title,'10 Arts',type,file_id,file_date FROM files WHERE class='10';
DELETE FROM files WHERE class IN ('9','10');

-- 4) Students already in class 9 / 10 must be given a group. Either edit each one in the admin panel,
--    or run lines like these with their real IDs (examples):
-- UPDATE students SET class='9 Science'  WHERE id IN ('SL-101','SL-102');
-- UPDATE students SET class='9 Arts'     WHERE id IN ('SL-103');
-- UPDATE students SET class='10 Science' WHERE id IN ('SL-104');
-- UPDATE students SET class='10 Arts'    WHERE id IN ('SL-105');
-- (students whose class is still plain '9' or '10' will not see any files until they get a group)
