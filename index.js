//imports the Express framework into your application. 
// It gives you access to the express function, which you use to create your server instance.
const express = require("express") 
//creates an instance of an Express application. allows defiing routes, apply middleware, handling incoming HTTP requests
const app = express()

app.use(express.json())

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`Server listening on port ${PORT}!`))