const express = require("express");
const loudness = require("loudness");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/volume", async (req, res) => {
    const volume = req.body.volume;

    try {
        await loudness.setVolume(volume);
        console.log("Volume:", volume);
        res.send("OK");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error");
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
