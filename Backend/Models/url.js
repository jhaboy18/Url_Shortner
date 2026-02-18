import mongoose from "mongoose";

const urlschema = new mongoose.Schema({
    shortcode: {
        type: String
    },
    longurl: String
});

export const Url = mongoose.model("shorturl", urlschema);
