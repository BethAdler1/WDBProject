// server/routes/postRoute.js
const express = require("express");
const FoodPosting = require("../models/postModel.js"); 
const router = express.Router();

router //Create post
    .post("/createPosting", async (req, res) => {
        try {
            const posting = await FoodPosting.createPosting(req.body);
            res.status(201).send(posting);
        } catch (err) {
            res.status(400).send({ message: err.message });
        }
    })
    //read posting by ID
    .get("/getPost/:userId", async (req, res) => {
        try {
            const posting = await FoodPosting.getPostingById(req.params.userId);
            res.send(posting);
        } catch (err) {
            res.status(404).send({ message: err.message });
        }
    })
    //Update posting by Id
    .put("/updatePosting/:userId", async (req, res) => {
        try {
            const updated = await FoodPosting.updatePosting(req.params.userId, req.body);
            res.send(updated);
        } catch (err) {
            res.status(400).send({ message: err.message });
        }
    })

    //Delete post by Id
    .delete("/deletePosting/:userId", async (req, res) => {
        try {
            const result = await FoodPosting.deletePosting(req.params.userId);
            res.send(result);
        } catch (err) {
            res.status(404).send({ message: err.message });
        }
    });

module.exports = router;