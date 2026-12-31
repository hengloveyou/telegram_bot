require("dotenv").config();
const express = require("express");
const path = require("path");
const userRoute = require("./ROUTES/userRoute");

const app = express();
const PORT = process.env.PORT || 5000;

const publicDir = path.join(__dirname, "PUBLIC");
const cssDir = path.join(__dirname, "CSS");

app.use("/CSS", express.static(cssDir));
app.use(express.static(publicDir));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", userRoute);

app.get("/", (req, res, next) => {
  res.sendFile(path.join(publicDir, "index.html"), (err) => {
    if (err) next(err);
  });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
module.exports = app;