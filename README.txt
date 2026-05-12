README FILE - StudentCompas

Project Subject
The project named studentcompas.It is a website for university students where they can find sources with what they are strugling with.
They can find past exams or notes for the searched subject and also they can chat with other students who have knowledges of the subject or the assigned teacher.
They can write their feedback the teacher with the  appropriate language and  rate the teacher.

Website contains four pages which are;
1.Home 
2.Notes & Past Exams 
3.Instructor Reviews
4.Student Chat


In Requeriments Part:
1.Preprations
-Observing Users
We speacially observed users when its exam period because most of the student search for notes,exams,instructor behaviour and help from other students. And the observations showed
that student needs a faster more accurate and simple platform.So we decided to make a website where these needs are fulfilled.

-Interviewing Users
Some of interview questions we asked during the interviews:
-Which academic materials do you need most?
-Do you usually search for past exams before exams?
-Would instructor reviews help you while choosing courses?
-Would you use a simple chat area to communicate with other students?

-Questionnaires and Surveys
We used a short questionnaire for to learn which features are most important for students.Survey topics included course notes, past exams, instructor reviews, chat features, and ease of use.
 
2.Target Users
The primary users are university students.
Characteristic;
-They are generally between 18 and 25 years old.
-They use computers tablets and mobile devices.
-They want to access information easier and quickly
-They will probably use the website more often during exam periods.

Limitations;
-some user might strugle with complex websites
-some user might be antisocial to ask for notes and exams from other students
-some users may have difficulty with crowded pages.
Because of these limitations we made the iterface with clear buttons,readable texts and simple page structure.

3.User Needs
The main users need mostly:
-Accessing course notes easily
-Finding past exams
-Uploading notes and exams
-Reading instructor reviews
-Sharing respectful opinions about instructors
-Communicating with other students

4.User Goals, Tasks, Actions
Goal: Find lecture notes
Task:Search for the lecture or upload a material
Action:Type lecture name, click Search, fill upload form, click Upload

Goal:Read or submit instructor reviews
Task:Fill the instructor review form
Action:Fill the instructor review form

Goal: Chat with other students
Task: send a message in the chat
Action: write a message and click send

5.Scenario
şeyma is a university student preparing for her UI Design midterm exams. She opens StudentCompas and goes to the Notes & Past Exams page. She searches for UI Design lecture notes and exams. 
Then, she checks the Instructor Reviews page to read opinions about the instructor whether she gives points for or not. Finally, she opens the Chat page and sends a message to ask other students about important exam topics.

Use Cases
Use Case 1: Searching Materials
Actor: şeyma
Description: The student searches for uploaded course material.
Main Flow:
1.Student opens the Notes & Past Exams page.
2.Student writes a course name in the search box.
3.Student clicks the Search button.
4.The system shows matching materials.

Use Case 2: Uploading Material
Actor: Nidanur
Description: The student uploads a course note or past exam.
Main Flow:
1.Student writes the course name.
2.Student selects material type as Note or Past Exam.
3.Student chooses a file.
4.Student clicks the Upload button.
5.The uploaded material is displayed on the page.

Use Case 3: Adding Instructor Review
Actor: Elif
Description: The student submits an instructor review.
Main Flow:
1.Student opens the Instructor Reviews page.
2.Student writes instructor name.
3.Student selects rating.
4.Student writes review text.
5.Student clicks Submit Review.
6.The system gives feedback message.

6.Gather Requeriments According to UI Principles
1.Visibility:
-Page links are visible in the header.
-The search bar includes a clear placeholder and a visible search button, making its purpose obvious.
-Important page titles are placed clearly.
-Uploaded materials are displayed immediately after submission, providing clear system feedback.

Affordance:
-Buttons look clickable.
-Input areas clearly show where users should type.
-Forms use labels to show their purpose.
-Radio buttons suggest that users must select one option.
-The navigation menu items look like links, guides users to different pages.

Feedback:
-When a material is uploaded, it appears under Uploaded Materials.
-When a chat message is sent, it appears in the chatbox.

In Design Part:
1.Conceptual Design
The website content is divided into four parts which are
-Home
-Notes & Past Exams
-Instructor Reviews
-Student Chat

The Content Diagram:
Home page connects the other three parts to each other.
Notes & Past Exams page contains search and upload operations.
Instructor Reviews page contains review form.
Chat page contains the message area.

2.Design Principles
Simplicity:
The interface uses a simple structure.
Each page has one main purpose and unnecessary elements are avoided.
Forms are kept simple with only a few requirements, reducing the user effort and confusion.
Consistent color usage and simple design elements make the interface easy to use.
Simple language is used throughout the interface, making it easy for all users to understand.

Structure:
The pages are organized with clear sections such as header, content area, forms, boxes
The navigation bar is placed at the top of every page, provides a stable structure for accessing different parts of the site.
Similar elements (such as buttons and forms) are placed in consistent positions, improves usability and reduces confusion of the user.
Search elements are placed together, and uploaded materials are displayed in a separate section.
Visual hierarchy is maintained using headings, spacing, and section divisions, allowing users to quickly identify important information.


Consistency:
The same header, colors, font type, and footer style are used across the pages.
Navigation menu items are in the same position, style, and behavior on every page
Buttons use similar colors, sizes, and styles, helping users recognize interactive elements.
Each page maintains a similar interaction flow, helping users adapt to new pages.
Form elements such as input fields, labels, and radio buttons have the same design pattern throughout the site.

Tolerance:
Required fields are used in forms to prevent empty submissions.
Buttons and forms are designed clearly to reduce user mistakes.
The chat system continues to function even if users send multiple messages quickly.
The system does not rely on strict input formats, making it more flexible and user-friendly.
Input validation make sures that users cannot submit incomplete or incorrect forms.
Clear feedback messages guide users when something goes wrong.

3.Human-Action Cycle Critique
Goal: The user wants to find academic materials and support.
Intention: The user decides to search, upload, review, or chat.
Action: The user clicks a link, writes text, or submits a form.
Execution: The system receives the input.
Perception: The user sees the result on the page.
Interpretation: The user understands whether the action was successful.
Evaluation: The user decides if the goal was completed.

4.Interaction Styles
Users can interact with visible elements such as buttons, input fields, and links.
Users input data through forms, such as uploading materials and submitting instructor reviews.
Users can easily move between pages  by selecting options from the menu.
Users can access directly to information by typing keywords in the search bar.
Users can communicate by sending messages in the chat box.

5.Graphical Interface Controls
Links:
Used for moving to different pages.

Buttons:
Used for actions such as Search, Upload, Clear, Submit Review, and Send.

Text inputs:
Used for lecture name, instructor name, and chat messages.

Radio buttons:
Used to choose material type as Note or Past Exam.

Select list:
Used to choose instructor rating.

Textarea:
Used to write detailed instructor review.

File input:
Used to choose material files.

Boxes:
Used to show main features,chat box, uploaded materials clearly.

6.Technologies Used
-HTML: page structure
-CSS: visual design
-Bootstrap: layout, buttons, forms, and grid support
-JavaScript: simple interaction, form response, search, upload display, and chat message display

7.Files in the Project
-index.html: Home page
-notes.html: Notes & Past Exams page
-instructors.html: Instructor Reviews page
-chat.html: Student Chat page
-style.css: style file
-script.js: JavaScript file
-sakaryauni.jfif: Background image
-README.txt: Project file

8.Testing
The website was tested by opening each page from the header links.
-Page links work correctly.
-Forms are visible and usable.
-Notes upload form displays entered materials.
-Search button shows results.
-Chat message input adds a new message.

9.Deficiencies
-The website does not use a real database.
-The chatbox is not a real-time chat system.
-Instructor reviews are not permanently stored.
-When the submit button is pressed, the message "Your message has been delivered" does not appear.




       







 



 