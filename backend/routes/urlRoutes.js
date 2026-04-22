const express = require("express");
const { nanoid } = require("nanoid");
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));

const Url = require("../models/Url");
const Click = require("../models/Click");

const router = express.Router();

// CREATE SHORT URL
router.post("/shorten", async (req, res) => {
  const { url, userId } = req.body; // userId passed if logged in

  const shortId = nanoid(6);

  try {
    await Url.create({
      shortId,
      originalUrl: url,
      userId: userId || null
    });

    res.json({
      shortId,
      shortUrl: `${req.protocol}://${req.get('host')}/${shortId}` // Dynamically get the host and port
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET STATS
router.get("/stats/:shortId", async (req, res) => {
  try {
    const url = await Url.findOne({ where: { shortId: req.params.shortId } });
    if (!url) {
      return res.status(404).json({ error: "URL not found" });
    }

    const clicks = await Click.findAll({
      where: { shortId: req.params.shortId },
      order: [['time', 'DESC']]
    });

    res.json({
      originalUrl: url.originalUrl,
      shortId: url.shortId,
      totalClicks: clicks.length,
      clicks
    });
  } catch (err) {
    console.error("Stats Error:", err);
    res.status(500).json({ error: "Server Error" });
  }
});

// GET USER URLS
router.get("/user/:userId", async (req, res) => {
  try {
    const urls = await Url.findAll({
      where: { userId: req.params.userId },
      order: [['createdAt', 'DESC']]
    });
    
    const urlsWithStats = await Promise.all(urls.map(async (url) => {
      const clicksCount = await Click.count({ where: { shortId: url.shortId } });
      return {
        ...url.toJSON(),
        clicksCount,
        shortUrl: `${req.protocol}://${req.get('host')}/${url.shortId}`
      };
    }));

    res.json(urlsWithStats);
  } catch (err) {
    console.error("Error fetching user URLs:", err);
    res.status(500).json({ error: "Server Error" });
  }
});

// REDIRECT + TRACK
router.get("/:shortId", async (req, res) => {
  try {
    let ip = req.headers['x-forwarded-for'] || req.ip;

    if (ip === "::1" || ip === "127.0.0.1" || ip === "::ffff:127.0.0.1") {
      ip = "8.8.8.8"; 
    }

    const geo = await fetch(`https://ipapi.co/${ip}/json/`)
      .then(res => res.json())
      .catch(() => ({})); 

    await Click.create({
      shortId: req.params.shortId,
      country: geo.country_name || "Unknown",
      city: geo.city || "Unknown"
    });

    const url = await Url.findOne({ where: { shortId: req.params.shortId } });

    if (url) {
      res.redirect(url.originalUrl);
    } else {
      res.status(404).send("URL not found");
    }
  } catch (err) {
    console.error("Error during redirect:", err);
    res.status(500).send("Internal Server Error");
  }
});

module.exports = router;
