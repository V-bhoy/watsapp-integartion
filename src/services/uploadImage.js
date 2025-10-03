function uploadProfileImage(req, res, err) {
     if(!req.file){
       return res.status(400).json({ error: "No file uploaded. Please attach an image." });
     }
     res.json({
       message: "Profile image uploaded successfully (overwritten if existed)",
       file: req.file.filename,
     });
}


async function uploadServiceImage(req, res) {
       if (!req.file) {
         return res
           .status(400)
           .json({ error: "No file uploaded. Please attach an image." });
       }
      res.json({
        message: "Service image uploaded successfully (overwritten if existed)",
        file: req.file.filename,
      });
}


module.exports = { uploadProfileImage, uploadServiceImage };