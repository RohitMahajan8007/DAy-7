const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
    tital:String,
    discription:String,
})

const noteModel =mongoose.model("notes",noteSchema);

module.exports = noteModel;