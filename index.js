//imports the Express framework into your application. 
// It gives you access to the express function, which you use to create your server instance.
const express = require("express") 
//creates an instance of an Express application. allows defiing routes, apply middleware, handling incoming HTTP requests
const app = express()

app.use(express.json())

//CORS middleware
app.use(function(req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");  
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");  
  next();
});

app.use("/users", userRoutes)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`Server listening on port ${PORT}!`))