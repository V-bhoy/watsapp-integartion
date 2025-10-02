require("dotenv").config();
const axios = require("axios");

async function sendWatsappMessageApi(to, message) {
    try {
        const token = process.env.WHATSAPP_TOKEN;
        const phone_number_id = process.env.WHATSAPP_PHONE_NUMBER_ID;
        const response = await axios.post(
            `https://graph.facebook.com/v17.0/${phone_number_id}/messages`,
            {
                messaging_product: "whatsapp",
                to,
                type: "text",
                text: {
                    body: message,
                },
            },
            {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
            }
        );
        return response.data;
 
    } catch (error) {
        console.error("Error sending WhatsApp message:", error);
        throw error;
    }
}

exports.sendWatsappMessageApi = sendWatsappMessageApi;
