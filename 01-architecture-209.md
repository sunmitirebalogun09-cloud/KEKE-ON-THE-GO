# 01-architecture

Project: Student Assignment Management System

## 1. Introduction

Our project is a Student Assignment Management System. It is a website where lecturers can give students assignments and students can submit their work.

We chose this idea because it can make sharing and submitting assignments easier. Students will be able to check their assignments and deadlines without having to look for paper copies.

## 2. Architectural layers

We decided to use a three-layer architecture. This means the system has three main parts.

The first part is the presentation layer. This is what students and lecturers see when they use the website. It includes the pages for logging in, viewing assignments and submitting work.

The second part is the application layer. This part handles what happens when a user does something on the website. For example, it checks login details and processes assignment submissions.

The third part is the data layer. This part stores the information used by the system, such as student details, lecturer details, assignments and submissions.

We chose these three layers because they make the system easier to arrange and understand. Each layer has its own job.

## 3. Steps in the system

A student will first open the website and log in. The system will check the login details. After logging in, the student can see the assignments uploaded by lecturers.

The student can choose an assignment, read the instructions and upload the completed work. The system will then save the submission details and show a message to confirm that the work has been submitted.

Lecturers will also be able to log in. They can add assignments, include instructions and deadlines, and check the work submitted by students.

## 4. Main parts of the back end

The back end is the part of the system that works behind the website. It will have these main parts:

1. Login: This checks the details entered by users before allowing them into the system.
2. User management: This keeps the details of students and lecturers.
3. Assignment management: This allows lecturers to add and manage assignments.
4. Submission management: This handles the work students upload and records when they submit it.
5. Database connection: This allows the system to save information and get it when needed.
6. Error checking: This checks for mistakes, such as missing information or an invalid file.

## 5. Technologies we plan to use

We plan to use HTML, CSS and JavaScript for the front end. HTML will be used to arrange the content on the pages, CSS will make the pages look better, and JavaScript will make the website respond to user actions.

For the back end, we plan to use Java with Spring Boot. Java will handle the main instructions of the system, while Spring Boot will help us build the web application.

We plan to use MySQL for the database because it can store information in tables, such as users, assignments and submissions.

We will use GitHub to keep our project files and allow group members to work together.

We chose these technologies because they are useful for building websites and can work together for this type of project.

## 6. Conclusion

The three-layer architecture will help us organise the Student Assignment Management System. The presentation layer will be used by students and lecturers, the application layer will handle their activities, and the data layer will store the information. We believe this is a suitable way to start building our project.
