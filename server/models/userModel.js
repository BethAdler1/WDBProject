//User Entity slides 15 and 34
const con = require("./db_connect")
const bcrypt = require("bcrypt")

async function createTable() {
    let sql = `
      CREATE TABLE IF NOT EXISTS User(
       User_ID INT(11) NOT NULL UNIQUE AUTO_INCREMENT,
       Name VARCHAR(50) NOT NULL UNIQUE,
       Email VARCHAR(50) NOT NULL UNIQUE,
       User_Type ENUM('Business','Individual','Club') NOT NULL,
       Password VARCHAR(254) NOT NULL,
       Phone VARCHAR(25) NOT NULL UNIQUE,
       CONSTRAINT userPK PRIMARY KEY(User_ID)
    );`
    
    await con.query(sql)
}
createTable()

async function userExists(user) {
    let sql = `
      SELECT * FROM User 
      WHERE userName=? OR email=?
    `
    let cuser = await con.query(sql, [user.userName, user.email])
    return cuser[0]
}

//Create/Register function
async function register(user) {
    let cuser = await userExists(user)
    if(cuser) throw Error("Username or Email already in use!")
    
    let hashedPassword = await bcrypt.hash(user.password, 10)
    
    let sql = `
      INSERT INTO User(userType, userName, password, email, phone)
      VALUES(?, ?, ?, ?, ?)
    `

    await con.query(sql, [user.userType, user.userName, hashedPassword, user.email, user.phone])

    cuser = await userExists(user)
    return cuser
}

// Read/Login function
async function login(user) {
    let cuser = await userExists(user)
    if(!cuser) throw Error("Username or email not in use!")
    
    let match = await bcrypt.compare(user.password, cuser.password)
    if(!match) throw Error("Password incorrect!")
        
    return cuser    
}
async function getAllUsers() {
    let sql = `SELECT * FROM User;`
    let result = await con.query(sql)
    return result
}
module.exports = { getAllUsers, register, login }
//create one http method that calls the function in your model file slide 40