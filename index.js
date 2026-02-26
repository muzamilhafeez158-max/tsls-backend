require("dotenv").config();

const express = require("express");
const multer = require("multer");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Since you are using links (not direct file uploads)
const upload = multer({ dest: "uploads/" });

/*
TSLS Submission Endpoint
Matches Shopify form action
*/
app.post("/apps/tsls-submit", upload.none(), async (req, res) => {

    try {

        console.log("Submission Received:");
        console.log(req.body);

        /*
        Future upgrades can include:
        - Shopify Metaobject creation
        - CDN file upload
        - Approval automation
        */

        res.send("Success — Submission Received ✅");

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }

});

app.get("/", (req, res) => {
    res.send("TSLS Backend Running 🚀");
});

app.listen(3000, () => {
    console.log("TSLS Backend Running on port 3000");
});