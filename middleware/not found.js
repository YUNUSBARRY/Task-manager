module.exports.notFound = (req, res) => {
  res
    .status(404)
    .json({ success: false, message: `"Page Not Found!" ${req.url}` });
};
