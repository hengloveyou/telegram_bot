require("dotenv").config();
const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const path = require("path");
const API_URL = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
const chartID = process.env.CHAT_ID;

const sendOneImage = async (imagePath) => {
  try {
    const form = new FormData();
    form.append("chat_id", chartID);
    form.append("photo", fs.createReadStream(imagePath));
    form.append(
      "caption",
      `
        DORA
      `,
    );
    const response = await axios.post(API_URL + "/sendPhoto", form, {
      headers: {
        form: form.getHeaders(),
      },
    });
  } catch (error) {
    console.error("error send image : ", error);
  }
};
const listImage = path.join(__dirname, "PHOTO", "1.jpg");
if (!fs.existsSync(listImage)) {
  console.log("image not found");
  console.log(listImage);
} else {
  sendOneImage(listImage);
}
