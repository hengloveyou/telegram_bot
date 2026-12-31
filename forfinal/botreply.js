require("dotenv").config();
const axios = require("axios");
const API_URL = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
let offset = 0;

const runBotReply = async () => {
  try {
    const response = await axios.get(API_URL + "/getUpdates", {
      params: { timeout: 30, offset },
    });
    for (let u of response.data.result) {
      offset = u.update_id + 1;

      if (u.message?.text) {
        const chatId = u.message.chat.id;
        let reply = "I don't understand your word!";

        const text = u.message?.text.toLowerCase();
        if (text == "hi") reply = "Hello, Mr/Mss";
        else if (text == "how are you?") reply = "I'm fine, thanks!";
        else if (text == "what is your name?") reply = "I'm BOT Telegram";
        else if (text == "where are you study?")
          reply = "I am studying at SETEC Institute.";

        const data = await axios.post(API_URL + "/sendMessage", {
          chat_id: chatId,
          text: reply,
        });
      }
    }

    setTimeout(runBotReply, 10000);
  } catch (error) {
    console.log("Error bot reply -> ", error);
  }
};

runBotReply();