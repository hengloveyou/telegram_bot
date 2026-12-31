require("dotenv").config();
const axios = require("axios");
if(process.env.CHAT_ID && process.env.BOT_TOKEN){
    console.log("Telegram bot is enabled");
    console.log("Chat ID: " + process.env.CHAT_ID);
}else{
    console.log("Telegram bot is disabled");
}
//create function getTelegramBot() -> access bot username
async function getTelegramBot() {
    if (!process.env.BOT_TOKEN || !process.env.CHAT_ID) {
        console.error("Set both BOT_TOKEN and CHAT_ID in your .env file.");
        return null;
    }
    // try {
    //     const response = await axios.get(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/getMe`);
    //     //return response.data.result.username;
    //     await axios.post(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`, 
    //     {
    //         chat_id: process.env.CHAT_ID,
    //         text: "Heyy, this is a test message from your Telegram bot!"
            
    //     }).then(() =>{
    //        console.log("Message sent to Telegram BOT!")
    //     });
    //     if(response.data.ok){
    //         console.log("Connected to Telegram BOT!")
    //         console.log("Bot username: " + response.data.result.username);
    //         return response.data.result.username;
    //     }
    // }catch (error) {
    //     console.error("Error getting bot username:", error);
    //     return null;
    // }

    try{
        const response = await axios.get(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/getMe`);
        const productId = 1, productName = "Sting", productPrice = 100, Qty = 2,
            description = "Sting", created = "22-12-2206";
        const amount = productPrice * Qty;
        const formatId = productId.toString().padStart(3, '0');
        const USDollar = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
        const message = `
            <b>===== PRODUCT INFORMATION =====</b>
            1. PRODUCT ID       : ${formatId}
            2. PRODUCT NAME     : <b>${productName}</b>
            3. PRICE            : <u>${USDollar.format(productPrice)}</u>
            4. QUANTITY         : <s><b>${Qty} Units</b></s>
            5. AMOUNT           : <i>${USDollar.format(amount)}</i>
            6. DESCRIPTION      : <a href="https://kisskh.do/">${description}</a>
            7. CREATED          : <code><u>${created}</u></code>
            <b><i>== END OF PRODUCTS ==</i></b>

        `;
        await axios.post(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
        {
            chat_id: process.env.CHAT_ID,
            text: message,
            parse_mode: "HTML"
        }).then(() =>{
           console.log("Message sent to Telegram BOT!")
        });
        if(response.data.ok){
            console.log("Connected to Telegram BOT!")
            console.log("Bot username: " + response.data.result.username);
            return response.data.result.username;
        }
    }catch (error) {
        console.error("Error sending message:", error);
    }


}
// call function telegramBot() and log the result
getTelegramBot();
