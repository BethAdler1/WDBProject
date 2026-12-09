const express = require("express");
const FoodPosting = require("../models/postModel.js"); 
const router = express.Router();

router
    .post("/createPosting", async (req, res) => {
        try {
            const posting = await FoodPosting.createPosting(req.body);
            res.status(201).send(posting);
        } catch (err) {
            res.status(400).send({ message: err.message });
        }
    })
    .delete("/deletePosting/:id", async (req, res) => {
        try {
            const result = await FoodPosting.deletePosting(req.params.id);
            res.send(result);
        } catch (err) {
            res.status(404).send({ message: err.message });
        }
    });

module.exports = router;