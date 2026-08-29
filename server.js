const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

/* =========================
   MIDDLEWARE
========================= */

app.use(cors());
app.use(express.json());

/* =========================
   FRONTEND
========================= */

const publicPath = __dirname;
console.log("SERVER FOLDER:", __dirname);
console.log(
    "INDEX EXISTS:",
    fs.existsSync(path.join(__dirname, "index.html"))
);
app.use(express.static(publicPath));

app.get("/", (req, res) => {
    res.sendFile(path.join(publicPath, "index.html"));
});

/* =========================
   DATA STORAGE
========================= */

const dataFile = path.join(__dirname, "muse-data.json");

function getData() {
    if (!fs.existsSync(dataFile)) {
        const initialData = {
            subscribers: [],
            savedStories: []
        };

        fs.writeFileSync(
            dataFile,
            JSON.stringify(initialData, null, 2)
        );

        return initialData;
    }

    try {
        return JSON.parse(
            fs.readFileSync(dataFile, "utf8")
        );
    } catch (error) {
        return {
            subscribers: [],
            savedStories: []
        };
    }
}

function saveData(data) {
    fs.writeFileSync(
        dataFile,
        JSON.stringify(data, null, 2)
    );
}

/* =========================
   HEALTH CHECK
========================= */

app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        message: "MUSE API is alive."
    });
});

/* =========================
   NEWSLETTER
========================= */

app.post("/api/subscribe", (req, res) => {
    const email = String(req.body.email || "")
        .trim()
        .toLowerCase();

    if (
        !email ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid email address."
        });
    }

    const data = getData();

    const exists = data.subscribers.some(
        subscriber => subscriber.email === email
    );

    if (exists) {
        return res.json({
            success: true,
            message: "You're already on the MUSE list."
        });
    }

    data.subscribers.push({
        email: email,
        subscribedAt: new Date().toISOString()
    });

    saveData(data);

    res.status(201).json({
        success: true,
        message: "You're on the MUSE list. Welcome."
    });
});

/* =========================
   GET SUBSCRIBERS
========================= */

app.get("/api/subscribers", (req, res) => {
    const data = getData();

    res.json({
        success: true,
        subscribers: data.subscribers
    });
});

/* =========================
   SAVE STORY
========================= */

app.post("/api/saved", (req, res) => {
    const storyId = String(req.body.storyId || "")
        .trim();

    if (!storyId) {
        return res.status(400).json({
            success: false,
            message: "Story ID is required."
        });
    }

    const data = getData();

    if (!data.savedStories.includes(storyId)) {
        data.savedStories.push(storyId);
        saveData(data);
    }

    res.status(201).json({
        success: true,
        savedStories: data.savedStories
    });
});

/* =========================
   GET SAVED STORIES
========================= */

app.get("/api/saved", (req, res) => {
    const data = getData();

    res.json({
        success: true,
        savedStories: data.savedStories
    });
});

/* =========================
   REMOVE SAVED STORY
========================= */

app.delete("/api/saved/:storyId", (req, res) => {
    const storyId = req.params.storyId;

    const data = getData();

    data.savedStories = data.savedStories.filter(
        id => id !== storyId
    );

    saveData(data);

    res.json({
        success: true,
        savedStories: data.savedStories
    });
});

/* =========================
   404 API RESPONSE
========================= */

app.use("/api", (req, res) => {
    res.status(404).json({
        success: false,
        message: "MUSE API endpoint not found."
    });
});

/* =========================
   START SERVER
========================= */

app.listen(PORT, () => {
    console.log("");
    console.log("================================");
    console.log("        MUSE SERVER");
    console.log("================================");
    console.log(`Frontend: http://localhost:${PORT}`);
    console.log(
        `Health:   http://localhost:${PORT}/api/health`
    );
    console.log("================================");
    console.log("");
});