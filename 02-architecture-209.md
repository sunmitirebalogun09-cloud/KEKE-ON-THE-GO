# 02-architecture

Project: Student Assignment Management System

## 1. Shape of the system

We plan to build the system as one web application. This means the main parts of the system will work together as one application instead of being many separate applications.

We chose this because our project is not too large, and it will be easier for our group to build and manage. We can arrange the application into sections for users, assignments and submissions. If the system becomes bigger in the future, we can consider changing how it is organised.

## 2. Database decision

We plan to use MySQL for the database. A database is needed because the system will have information that must be saved and accessed later.

We expect to have three main tables.

The Users table will contain details such as each user's name, email and role. The role will show whether the person is a student or a lecturer.

The Assignments table will contain the assignment title, instructions, deadline and the lecturer who created it.

The Submissions table will contain the student who submitted the work, the assignment it belongs to, the file location and the date it was submitted.

We will not save users' actual passwords as plain text. Passwords should be protected using secure password hashing.

## 3. How we plan to host the system

We plan to host the website online using a cloud hosting service. This will allow students and lecturers to use it through the internet instead of having to run it on one person's computer.

First, we will build and test the system on our computers. When it is working properly, we can choose a cloud hosting service that fits our needs and budget.

The website will need a connection to the MySQL database. We will also keep passwords, database details and other private keys out of our GitHub files.

## 4. What we will build and what we will use

We plan to build the main features ourselves because they are the important parts of our project.

We will build the pages for students and lecturers, the login features, the section for lecturers to add assignments, and the section where students can submit their work. We will also build the part that allows users to check submission status.

For other things, we can use services that already exist. For example, we will use GitHub to store our code and help group members work together. We can use a cloud hosting service to put the website online. If needed, we can also use an existing file storage service to keep uploaded assignments.

We chose this approach because it will save time and allow us to focus on the main features of the system.

## 5. Security and keeping information safe

We will make sure that only lecturers can add or change assignments. Students should only be able to see and manage their own submissions.

We will also check the type and size of files uploaded by students. Passwords and other private information must be protected. The database should be backed up so that important information is not easily lost.

## 6. Conclusion

We believe that one web application with a MySQL database is a good starting point for this project. It is simple enough for our group to manage and it can support the main things students and lecturers need. We can improve it later if we decide to add more features.
