const express = require("express");
const path = require("path");
const axios = require("axios");

const router = express.Router();

router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "PUBLIC", "index.html"));
});

router.post("/sendMessage", async (req, res) => {
  const { fullname, email, position, description } = req.body;
  console.log("Form submitted:", { fullname, email, position, description });

  if (!process.env.BOT_TOKEN || !process.env.CHAT_ID) {
    return res.status(500).json({
      status: 500,
      message: "BOT_TOKEN or CHAT_ID is missing in .env",
    });
  }

  const message = [
    "---------- USER INFORMATION FORM ----------",
    `1. Fullname    : ${fullname}`,
    `2. Email       : ${email}`,
    `3. Position    : ${position}`,
    `4. Description : ${description || "-"}`,
    "------------ END OF INFORMATION ------------",
  ].join("\n");

  try {
    await axios.post(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
      {
        chat_id: process.env.CHAT_ID,
        text: message,
      }
    );

    return res.status(200).json({
      status: 200,
      message: "Form submitted and sent to Telegram successfully",
      data: { fullname, email, position, description },
    });
  } catch (error) {
    const detail = error.response?.data || error.message;
    console.error("Failed to send Telegram message:", detail);
    return res.status(500).json({
      status: 500,
      message: "Failed to send message to Telegram",
      error: detail,
    });
  }
});

module.exports = router;