import { Url } from "../Models/url.js";
import shortid from "shortid";

export const shortUrl = async (req, res) => {

    const longurl = req.body.longurl;
    const shortID = shortid.generate();

    const shorturl = `http://localhost:1000/${shortID}`;

    // save to database
    const newurl = new Url({
        shortcode: shortID,
        longurl: longurl
    });

    await newurl.save();

    res.render("index.ejs", { shortUrl: shorturl });
};
