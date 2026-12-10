 # WDB26 — Food Posting Web Application

A Node.js, Express, and MySQL web application where users can register, log in, and create food postings.

## Project Setup and Execution

1. **Prerequisites:** Install [Node.js](https://nodejs.org/) (v18+) and [MySQL Server](https://dev.mysql.com/).
2. **Clone and install dependencies:**
   ```bash
   git clone [https://github.com/BethAdler1/WDBProject.git](https://github.com/BethAdler1/WDBProject.git)
   cd WDBProject
   npm install
<p>
You must create a .env file in the project root with your database credentials
<p>

<ul>
<li> MYSQL_HOST=localhost</li>
<li> MYSQL_USERNAME=root </li>
<li>MYSQL_PSWD=your_mysql_password

</li>
<li>
MYSQL_DB=your_database_name
</li>
<li>
PORT=3001
</li>
</ul>

<p>
Create the MySQL database (tables are created automatically when the server starts)
then start the server by running npm run dev OR node index
</p>

 <h2> Entity-Relationship Diagram (ERD)</h2>
 <ul>
   <li><strong>What it is: </strong>A visual conceptual blueprint that outlines the system's data architecture by mapping out entities , their attributes, and the specific relationships connecting them based on business rules.</li>
   <li><strong>Purpose: </strong>To provide a high-level, human-readable overview of the data requirements. Allowing all those involved to agree on the system's scope and components and logic before code is written.</li>
 </ul>

## Future Work and Enhancements

<p>Have a homepage where a user can see all posts, and there be a link from there that they can fill out the post form. The post would then show up in the feed on the homepage with all other posts, and also on their personal feed that shows just their individual posts. I would also ADD UI views to browse all active postings, edit existing posts or user accounts, and delete posts or profiles.</p>


![System Design Diagram](/images/ERD_image_WDB.png)
<h2>Relational Model</h2>
 <ul>
   <li><strong>What it is: </strong>Translates the conceptual ERD into structured tables (relations).</li>
   <li><strong>Purpose: </strong>To bridge the gap between abstract design and physical database implementation.</li>
 </ul>

![Relations Diagram](/images/RelationsDiagram.png)
a. What problem does your app solve or what purpose does it serve?

reviving my previous hackathon Idea: The Problem: Addressing Food Insecurity and Resource Waste on Campus
1. Underutilized Food Resources -Clubs and Organizations frequently host events with leftover food that needs a better outreach system to reach students who could use it. -Local Businesses often have surplus food that goes to waste instead of being redistributed.
2. Inefficient Dining Dollar Sharing Many students run out of dining dollars weeks before the semester ends, while others have a surplus that ultimately goes to waste.
b. Who is the intended user?
Flexible Accounts: Users can sign up as an Individual, a Club/Organization, or a Local Business

c. What actions will users be able to perform (e.g., sign up, add items, search,
comment, etc.)?
Anyone can create a post detailing available food, including the location and a custom message describing what's available (e.g., "Leftover pizza from 6 PM event," "Box of pastries available until 1 PM").
<h2> Database and Tables</h2>

![Show Tables](/images/SHOW_TABLES.png)

![Describe Tables](/images/DESCRIBE_TABLES.png)