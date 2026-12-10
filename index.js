//index.js
//imports the Express framework into your application. 
// It gives you access to the express function, which you use to create your server instance.
require("dotenv").config()
const express = require("express")
const path = require("path")
const app = express()

const userRoutes = require("./server/routes/userRoute.js")
const postRoutes = require("./server/routes/postRoute.js")

app.use(express.json())
app.use(express.static(path.join(__dirname, "public")))


//CORS middleware
app.use(function(req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");  
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");  
  next();
});

app.use("/users", userRoutes)
app.use("/postings", postRoutes)

app.get("/", (req, res) => {
    res.redirect("/forms/register.html");
});

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`Server listening on port ${PORT}!`))