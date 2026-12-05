//User Entity slides 15 and 34

async function createTable() {
    let sql = `
      CREATE TABLE IF NOT EXISTS user(
       User_ID INT(11) NOT NULL UNIQUE AUTO_INCREMENT,
       Name VARCHAR(50) NOT NULL UNIQUE,
       Email VARCHAR(50) NOT NULL UNIQUE,
       User_Type ENUM('Business','Individual','Club') NOT NULL,
       password VARCHAR(254) NOT NULL,
       Phone VARCHAR(25) NOT NULL UNIQUE,
       CONSTRAINT userPK PRIMARY KEY(User_ID)
    );`
    
    await con.query(sql)
}
createTable()

async function getAllUsers() {
    let sql = `SELECT * FROM user;`
    let result = await con.query(sql)
    return result
}
module.exports = { getAllUsers }
//create one http method that calls the function in your model file slide 40