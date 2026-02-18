import express from "express";
import mongoose from "mongoose";
import { shortUrl } from "./controllers/Url.js";
import { Url } from "./Models/url.js";

const app = express();

// ✅ MongoDB Connection
const URI =
  "mongodb://raunak:1234@ac-u2hztlu-shard-00-00.z9xoaim.mongodb.net:27017,ac-u2hztlu-shard-00-01.z9xoaim.mongodb.net:27017,ac-u2hztlu-shard-00-02.z9xoaim.mongodb.net:27017/nodejs?ssl=true&replicaSet=atlas-ggardl-shard-0&authSource=admin&retryWrites=true&w=majority";

mongoose
  .connect(URI, {
    family: 4,
    serverSelectionTimeoutMS: 5000,
  })
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log("Connection Error:", err));

// ✅ Middleware
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// ✅ Home Route
app.get("/", (req, res) => {
  res.render("index", { shortUrl: null });
});

// ✅ Shorten URL Route (Controller use kar rahe hain)
app.post("/short", shortUrl);

// ✅ Redirect Route (VERY IMPORTANT)
app.get("/:code", async (req, res) => {
  try {
    const url = await Url.findOne({ shortcode: req.params.code });

    if (url) {
      return res.redirect(url.longurl);
    } else {
      return res.send("URL not found");
    }
  } catch (error) {
    console.log(error);
    res.send("Server Error");
  }
});

// ✅ Server Start
const port = 1000;

app.listen(port, () =>
  console.log(`Server is running on http://localhost:${port}`)
);
