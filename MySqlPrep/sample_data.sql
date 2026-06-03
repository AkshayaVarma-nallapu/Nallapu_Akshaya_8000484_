INSERT INTO Users
(user_id, full_name, email, city, registration_date)
VALUES
(1,'Alice Johnson','alice@example.com','New York','2024-12-01'),
(2,'Bob Smith','bob@example.com','Los Angeles','2024-12-05'),
(3,'Charlie Lee','charlie@example.com','Chicago','2024-12-10'),
(4,'Diana King','diana@example.com','New York','2025-01-15'),
(5,'Ethan Hunt','ethan@example.com','Los Angeles','2025-02-01');
SELECT * FROM Users;
INSERT INTO Events
(event_id, title, description, city, start_date, end_date, status, organizer_id)
VALUES
(1,'Tech Innovators Meetup','A meetup for tech enthusiasts.','New York',
'2025-06-10 10:00:00','2025-06-10 16:00:00','upcoming',1),

(2,'AI & ML Conference','Conference on AI and ML advancements.',
'Chicago',
'2025-05-15 09:00:00','2025-05-15 17:00:00',
'completed',3),

(3,'Frontend Development Bootcamp',
'Hands-on training on frontend tech.',
'Los Angeles',
'2025-07-01 10:00:00',
'2025-07-03 16:00:00',
'upcoming',2);
SELECT * FROM Events;
INSERT INTO Sessions
(session_id, event_id, title, speaker_name, start_time, end_time)
VALUES
(1,1,'Opening Keynote','Dr. Tech',
'2025-06-10 10:00:00',
'2025-06-10 11:00:00'),

(2,1,'Future of Web Dev','Alice Johnson',
'2025-06-10 11:15:00',
'2025-06-10 12:30:00'),

(3,2,'AI in Healthcare','Charlie Lee',
'2025-05-15 09:30:00',
'2025-05-15 11:00:00'),

(4,3,'Intro to HTML5','Bob Smith',
'2025-07-01 10:00:00',
'2025-07-01 12:00:00');
INSERT INTO Registrations
(registration_id, user_id, event_id, registration_date)
VALUES
(1,1,1,'2025-05-20'),
(2,2,1,'2025-05-21'),
(3,3,2,'2025-05-01'),
(4,4,3,'2025-06-15'),
(5,5,3,'2025-06-16');
INSERT INTO Feedback
(feedback_id, user_id, event_id, rating, comments, feedback_date)
VALUES
(1,1,1,5,'Excellent event','2025-06-10'),
(2,2,1,4,'Very informative','2025-06-10'),
(3,3,2,5,'Loved the AI sessions','2025-05-15'),
(4,4,3,4,'Good bootcamp','2025-07-03'),
(5,5,3,3,'Could be improved','2025-07-03');