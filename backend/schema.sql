CREATE DATABASE IF NOT EXISTS online_learning;
USE online_learning;

CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  category VARCHAR(80)
);

CREATE TABLE IF NOT EXISTS questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT NOT NULL,
  question_text TEXT NOT NULL,
  option_a VARCHAR(255) NOT NULL,
  option_b VARCHAR(255) NOT NULL,
  option_c VARCHAR(255) NOT NULL,
  option_d VARCHAR(255) NOT NULL,
  correct_option CHAR(1) NOT NULL,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

INSERT INTO courses (title, description, category) VALUES
('HTML & CSS Basics', 'Learn webpage structure and styling.', 'Web Development'),
('JavaScript Fundamentals', 'Learn variables, functions and DOM basics.', 'Programming'),
('Python Programming', 'Learn Python syntax and problem solving.', 'Programming');

INSERT INTO questions
(course_id, question_text, option_a, option_b, option_c, option_d, correct_option)
VALUES
(1, 'What does HTML stand for?', 'Hyper Text Markup Language', 'High Text Machine Language', 'Hyper Tool Multi Language', 'Home Text Markup Language', 'A'),
(1, 'Which tag creates a paragraph?', '<p>', '<h1>', '<img>', '<br>', 'A'),
(2, 'Which keyword declares a block-scoped variable?', 'var', 'let', 'print', 'define', 'B'),
(2, 'Which symbol is used for strict equality in JavaScript?', '=', '==', '===', '!=', 'C'),
(3, 'Which function displays output in Python?', 'echo()', 'printf()', 'console.log()', 'print()', 'D');