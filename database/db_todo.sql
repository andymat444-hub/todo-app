-- Weekly Planner database (MySQL)
-- Run this whole script once in MySQL Workbench. It deletes and recreates db_todo.

DROP DATABASE IF EXISTS db_todo;
CREATE DATABASE db_todo;
USE db_todo;

CREATE TABLE Users (
    UserID INT AUTO_INCREMENT PRIMARY KEY,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    PhoneNumber VARCHAR(20) NOT NULL,
    Email VARCHAR(60) NOT NULL UNIQUE,
    Password_hash VARCHAR(300) NOT NULL
);

CREATE TABLE Days (
    DaysID INT PRIMARY KEY,
    Name VARCHAR(20) NOT NULL
);

CREATE TABLE Task (
    TaskID INT AUTO_INCREMENT PRIMARY KEY,
    Title VARCHAR(300) NOT NULL,
    Is_Done BOOLEAN NOT NULL DEFAULT FALSE,
    Created_At DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UserID INT NOT NULL,
    DaysID INT NOT NULL,
    FOREIGN KEY (UserID) REFERENCES Users(UserID),
    FOREIGN KEY (DaysID) REFERENCES Days(DaysID)
);

-- The 7 days of the week
INSERT INTO Days (DaysID, Name) VALUES
(1, 'Monday'), (2, 'Tuesday'), (3, 'Wednesday'), (4, 'Thursday'),
(5, 'Friday'), (6, 'Saturday'), (7, 'Sunday');

-- Test user (login comes in version 2, the API uses UserID 1 for now)
INSERT INTO Users (FirstName, LastName, PhoneNumber, Email, Password_hash)
VALUES ('Test', 'User', '0000000000', 'test@test.com', 'temporary');

-- Example tasks
INSERT INTO Task (Title, UserID, DaysID) VALUES
('Study C#', 1, 1),
('Gym', 1, 1),
('Meet my friend for the project', 1, 3);
