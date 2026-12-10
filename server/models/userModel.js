// server/models/userModel.js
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
       Password VARCHAR(50) NOT NULL,
       Phone VARCHAR(25) NOT NULL UNIQUE,
       CONSTRAINT userPK PRIMARY KEY(User_ID)
    );
    `;
    
    await query(sql)
}
const { query } = require("./db_connect")
createTable()

async function userExists(name, email) {
    let sql = `
      SELECT * FROM User 
      WHERE Name=? OR Email=?
    `
    let rows = await query(sql, [name, email])
    return rows[0]
}

//Create/Register function
async function register(user) {
    if (!user.Name || !user.Email || !user.Password || !user.User_Type || !user.Phone) {
        throw new Error("Name, Email, Password, User_Type, and Phone are required!");
    }

    let existing = await userExists(user.Name, user.Email);
    if(existing){
    throw new Error("Username or Email already in use!");
}
    let hashedPassword = await bcrypt.hash(user.Password, 10)
    
    let sql = `
      INSERT INTO User(Name, Email, User_Type, Password, Phone)
      VALUES(?, ?, ?, ?, ?)
    `;
    await query(sql, [user.Name, user.Email, user.User_Type, hashedPassword, user.Phone]);

    const createdUser =  await userExists(user.Name, user.Email);
    if(!createdUser) {
        throw new Error("Failed to retrieve newly registered user.")
    }
    delete createdUser.Password;
    return createdUser;
   // return await getUserById(result.insertID);
}

// Login helper function verifies password
async function login(user) {
    let dbUser = await userExists(user.Name, user.Email);
    if(!dbUser) throw new Error("Username or email not in use!")
    
    let match = await bcrypt.compare(user.Password, dbUser.Password)
    if(!match) throw new Error("Password incorrect!")
        
    return dbUser    
}
//Read (Get user by ID)
async function getUserById(userId) {
    let sql = `SELECT User_ID, Name, Email, User_Type, Phone FROM User WHERE User_ID=?`;
    let rows = await query(sql, [userId])
    if (!rows[0]){
        throw new Error("User not found!")
}
    return rows[0];
}

//async function getAllUsers() {
  //  let sql = `SELECT * FROM User;`
  //  let result = await query(sql)
  //  return result
//}



// 3. UPDATE (Update user by ID)
async function updateUser(userId, updates) {
    const existing = await getUserById(userId);
    const name = updates.Name || existing.Name;
    const email = updates.Email || existing.Email;
    const userType = updates.User_Type || existing.User_Type;
    const phone = updates.Phone || existing.Phone;
    let passwordSql = "";
    const params = [name, email, userType, phone];

    if (updates.Password) {
        const hashed = await bcrypt.hash(updates.Password, 10);
        passwordSql = ", Password = ?";
        params.push(hashed);
    }

    params.push(userId);
    let sql = `
      UPDATE User
      SET Name = ?, Email = ?, User_Type = ?, Phone = ?${passwordSql}
      WHERE User_ID = ?
    `;
    await query(sql, params);
    return await getUserById(userId);
}

// 4. DELETE (Delete user by ID)
async function deleteUser(userId) {
    let sql = `DELETE FROM User WHERE User_ID = ?`;
    let result = await query(sql, [userId]);
    if (result.affectedRows === 0) {
        throw new Error("User not found!");
    }
    return { message: "User deleted successfully!", User_ID: Number(userId) };
}
module.exports = {  register, login, getUserById, updateUser, deleteUser }