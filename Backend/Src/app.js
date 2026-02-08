const express = require("express");
const noteModel = require("./Models/notes.model");
const cors = require("cors");
const path = require("path");


const app = express();

app.use(express.json());
app.use(cors())
app.use(express.static("./public"));


app.post("/api/notes", async (req, res) => {
  const { tital, discription } = req.body;

  const note = await noteModel.create({ tital, discription });

  res.status(201).json({
    message: "Note suceessfully Created...",
    note,
  });
});


app.get("/api/notes",async(req,res)=>{
    const notes = await noteModel.find();

    res.status(200).json({
        message:"note successfully Fatched..",
        notes
    })
})



app.delete("/api/notes/:id",async(req,res)=>{
    const id = req.params.id;

    await noteModel.findByIdAndDelete(id)

    res.status(200).json({
        message:"Note deleted successfully..."
    })
})


app.patch("/api/notes/:id",async(req,res)=>{
    const id = req.params.id
    const {discription} =req.body

    await noteModel.findByIdAndUpdate(id,{discription})


    res.status(200).json({
        message:"Note updated Successfully...."
    })
});




app.get("*name", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "/public/assets/index.html"));
});


module.exports = app;
