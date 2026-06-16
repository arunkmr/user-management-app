const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/users", (req, res)=>{
    const query = "Select * from users";
    db.query(query, (err, result)=>{
        if(err) {
            return res.status(500).json({
                success:false,
                message: "Database Error"
            });
        }
        res.status(200).json({
            success : true,
            data : result
        });
    });
});
module.exports = router