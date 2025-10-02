const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
const { sendWatsappMessage } = require('./src/services/watsapp.js');

app.use(express.json());

app.get("/", (_, res) => {
    res.redirect("/api");
})

app.get("/api", (_, res) => {
    res.json({ message: "Hello from the server!" });
})

app.post("/api/send-message", sendWatsappMessage);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT}/api to see the response.`);
});