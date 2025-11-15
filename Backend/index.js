const express=require("express")
const app=express();
const mongoose=require("mongoose")
const Users=require("./models/usermodel.js")
const cors=require("cors");
app.use(cors())
app.use(express.json())


// connet mongoDB
main().catch(err => console.log(err));
async function main() {
    await mongoose.connect("mongodb+srv://Socialmediaapp:Socialmediaapp@cluster0.a2y0xn3.mongodb.net/")
    console.log(" Conneted Mongodb Atlas")
}

app.post("/api/users/register",async(req,res)=>{
   try {
   const newuser= await new Users(req.body).save()
    res.status(200).json(newuser)
   } catch (error) {
 console.log(error)
   } 
})

app.post("/api/users/login",async(req,res)=>{
    try{
        let user=await Users.findOne({email:req.body.email});

        if(!user) return res.status(404).json("User not found");
        if(user.password!==req.body.password) return res.status(400).json("Wrong password");
        res.status(200).json(user);

    }catch(err){
        res.status(500).json(err);
    }
})

app.get("/",(req,res)=>{
    res.send("hello word")
});



app.listen(2025,()=>{
    console.log("server running at localhost:2025")
})