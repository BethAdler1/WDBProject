// server/models/postModel.js
const {query} = require("./db_connect"); 

async function createTable() {
    let sql = `
      CREATE TABLE IF NOT EXISTS food_posting (
        Posting_ID INT(11) NOT NULL AUTO_INCREMENT,
        Title VARCHAR(100) NOT NULL,
        Description VARCHAR(400) DEFAULT NULL,
        Posted_At DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        Expires_At DATETIME GENERATED ALWAYS AS (DATE_ADD(Posted_At, INTERVAL 24 HOUR)) STORED,
        Location VARCHAR(100) NOT NULL,
        Photo VARCHAR(400) DEFAULT NULL,
        User_ID INT(11) NOT NULL,
        CONSTRAINT postingPK PRIMARY KEY (Posting_ID)
      );
    `;
    await query(sql);
}

createTable();


// Create a new food posting
async function createPosting(posting) {
    if (!posting.Title || !posting.Location || !posting.User_ID) {
        throw new Error("Title, Location, and User_ID are required!");
    }

    let sql = `
      INSERT INTO food_posting (Title, Description, Location, Photo, User_ID)
      VALUES (?, ?, ?, ?, ?)
    `;
    let result = await query(sql, [
        posting.Title,
        posting.Description || null,
        posting.Location,
        posting.Photo || null,
        posting.User_ID
    ]);

    // Fetch and return the newly created posting (including auto-generated fields)
    return await getPostingById(result.insertId);
}

// Read a single posting by Posting_ID
async function getPostingById(postingId) {
    let sql = `
      SELECT * FROM food_posting
      WHERE Posting_ID = ?
    `;
    let rows = await query(sql, [postingId]);
    if (!rows[0]) {
        throw new Error("Food posting not found!");
    }
    return rows[0];
}
//Update by posting Id
// 3. UPDATE (by Posting_ID)
async function updatePosting(postingId, updates) {
    const existing = await getPostingById(postingId);

    const title = updates.Title || existing.Title;
    const description = updates.Description !== undefined ? updates.Description : existing.Description;
    const location = updates.Location || existing.Location;
    const photo = updates.Photo !== undefined ? updates.Photo : existing.Photo;

    let sql = `
      UPDATE food_posting
      SET Title = ?, Description = ?, Location = ?, Photo = ?
      WHERE Posting_ID = ?
    `;
    await query(sql, [title, description, location, photo, postingId]);
    return await getPostingById(postingId);
}

// 4. DELETE (by Posting_ID)
async function deletePosting(postingId) {
    let sql = `
      DELETE FROM food_posting
      WHERE Posting_ID = ?
    `;
    let result = await query(sql, [postingId]);
    if (result.affectedRows === 0) {
        throw new Error("Food posting not found!");
    }
    return { message: "Food posting deleted successfully!", Posting_ID: Number(postingId) };
}

module.exports = { createPosting, getPostingById, updatePosting, deletePosting };