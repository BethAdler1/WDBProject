// server/routes/userRoute.js
const express = require("express")
const User = require("../models/userModel.js")
const router = express.Router()



//Register/Create
router.post('/register', async (req, res) => {
    try {
        const user = await User.register(req.body)
        res.status(201).send({...user, password: undefined})
    } catch(err) {
        res.status(400).send({message: err.message})
    }
})
//Login
router.post('/login', async (req, res) => {
    try {
        const user = await User.login(req.body)
        res.send({...user, password: undefined})
    } catch(err) {
        res.status(401).send({message: err.message})
    }
})
// Read user by ID
router.get('/:userId', async (req, res) => {
    try {
        const user = await User.getUserById(req.params.userId);
        res.send(user);
    } catch(err) {
        res.status(404).send({message: err.message})
    }
});

// Update user by ID
router.put("/:userId", async (req, res) => {
    try {
        const updated = await User.updateUser(req.params.userId, req.body);
        res.send({ ...updated, Password: undefined });
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
});

// Delete user by ID
router.delete("/:userId", async (req, res) => {
    try {
        const result = await User.deleteUser(req.params.userId);
        res.send(result);
    } catch (err) {
        res.status(404).send({ message: err.message });
    }
});
module.exports = router