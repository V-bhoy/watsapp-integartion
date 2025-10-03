const express = require('express');
const path = require('path');
const { upload } = require("./src/config.js");
const { serviceFilter } = require('./src/middlewares/serviceFilter.js');
const { errorHandler } = require('./src/middlewares/errorHandler.js');
const { uploadProfileImage, uploadServiceImage } = require('./src/services/uploadImage.js');


const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.static("public"));
app.use("/images", express.static(path.join(__dirname, "images")));

app.get("/api", (_, res) => {
    res.json({ message: "Hello from the server!" });
});

app.post("/api/upload/profile/:customerId", upload.single("image"), uploadProfileImage);

app.post( "/api/upload/service/:customerId/:serviceNo", serviceFilter,
  upload.single("image"),
  uploadServiceImage
);

app.use(errorHandler);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT}/ to see the homepage.`);
    console.log(`Visit http://localhost:${PORT}/api to see the response.`);
});