const {sendWatsappMessageApi} = require("../api/watsapp-api.js");

async function sendWatsappMessage(req, res) {
    try {
        const { to, message } = req.body;
        if (!to || !message) {
            return res.status(400).json({ error: "Please provide valid request data!" });
        }
        if(!to || !to.startsWith('+') || to.length < 10) {
            return res.status(400).json({ error: "Please provide a valid phone number with country code!" });
        }
        if(!message || message.trim().length === 0) {
            return res.status(400).json({ error: "Message cannot be empty!" });
        }

        const response = await sendWatsappMessageApi(to, message);
        res.status(200).json({
             message: "WhatsApp message sent successfully!",
             data: response,
           });
    } catch (error) {
        console.error("Error sending WhatsApp message:", error.response?.data || error.message);
        res.status(500).json({ error: "Failed to send WhatsApp message." });
    }
}

exports.sendWatsappMessage = sendWatsappMessage;