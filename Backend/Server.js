require("dotenv").config();
const app = require("./Src/app");
const connectDB = require("./Src/Config/database");



connectDB();

app.listen(3000,()=>{
    console.log("Server is running....");
    
})