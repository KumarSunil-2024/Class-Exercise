-- Create Database
CREATE DATABASE TechNovaDB;
USE TechNovaDB;

-- Create Tables based on (Proper + Normalized) formate
CREATE TABLE Department (
    DeptID INT PRIMARY KEY,
    DeptName VARCHAR(50) UNIQUE,
    Location VARCHAR(50)
);

-- Schema of Employee Table
CREATE TABLE Employee (
    EmpID INT PRIMARY KEY,
    EmpName VARCHAR(50),
    Gender CHAR(1),
    DOB DATE,
    HireDate DATE,
    DeptID INT,
    FOREIGN KEY (DeptID) REFERENCES Department(DeptID)
);

-- Schema of Project Table
CREATE TABLE Project (
    ProjectID INT PRIMARY KEY,
    ProjectName VARCHAR(50),
    DeptID INT,
    StartDate DATE,
    EndDate DATE,
    FOREIGN KEY (DeptID) REFERENCES Department(DeptID)
);

-- Schema of Performance Table
CREATE TABLE Performance (
    EmpID INT,
    ProjectID INT,
    Rating INT,
    ReviewDate DATE,
    PRIMARY KEY (EmpID, ProjectID),
    FOREIGN KEY (EmpID) REFERENCES Employee(EmpID),
    FOREIGN KEY (ProjectID) REFERENCES Project(ProjectID)
);

-- Schema of Reward Table
CREATE TABLE Reward (
    EmpID INT,
    RewardMonth VARCHAR(20),
    RewardAmount DECIMAL(10,2),
    PRIMARY KEY (EmpID, RewardMonth),
    FOREIGN KEY (EmpID) REFERENCES Employee(EmpID)
);

INSERT INTO Department VALUES
(101, 'IT', 'Bangalore'),
(102, 'HR', 'Delhi'),
(103, 'Finance', 'Mumbai');

INSERT INTO Employee VALUES
(1, 'Asha', 'F', '1990-07-12', '2018-06-10', 101),
(2, 'Raj', 'M', '1988-04-09', '2020-03-22', 102),
(3, 'Neha', 'F', '1995-01-15', '2021-08-05', 101);

INSERT INTO Project VALUES
(201, 'Payroll System', 102, '2023-01-01', '2023-06-30'),
(202, 'Website Development', 101, '2023-02-01', '2023-12-31'),
(203, 'Finance Tracker', 103, '2023-03-01', '2023-09-30');

INSERT INTO Performance VALUES
(1, 202, 5, '2024-01-10'),
(2, 201, 4, '2024-01-12'),
(3, 202, 5, '2024-01-15');

INSERT INTO Reward VALUES
(1, 'January', 5000),
(2, 'January', 3000),
(3, 'January', 4500);

-- Output Result
SHOW DATABASES;

USE TechNovaDB;

SHOW TABLES;

DESC Department;
DESC Employee;
DESC Project;
DESC Performance;
DESC Reward;

SELECT * FROM Department;
SELECT * FROM Employee;
SELECT * FROM Project;
SELECT * FROM Performance;
SELECT * FROM Reward;