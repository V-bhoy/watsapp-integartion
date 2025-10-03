function serviceFilter(req, res, next){
  const { serviceNo } = req.params;
  if (serviceNo < 1 || serviceNo > 4) {
    return res
      .status(400)
      .json({ error: "Service number must be between 1 and 4" });
  }
  next();
};


module.exports = { serviceFilter };