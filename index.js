const express = require("express")

const app = express();

app.use(express.json())

let users = [
    {
        name:"Aman",
        email:"aman@gmail.com"
    }
];


app.get("/",(req,res)=>{
    res.send("This is revision backend")
})

app.post("/post",(req,res)=>{
    //const{name,email} = req.body;
    const name = req.body.name;
    const email = req.body.email;
    if(!name || !email){
        return res.status(401).send({message:"Please fill all details"})
    }
    const newUser = {
        name,email
    }

    users.push(newUser)
    res.status(201).send({message:"User created sucessfully"})


})

app.get("/users",(req,res)=>{
    res.status(200).send({users:users})
})

app.get("/users/:name",(req,res)=>{
    const {name} = req.params;
    let user = "";
    for(let i=0;i<users.length;i++){
        if(users[i].name == name){
            user = users[i];
        }
    }

    res.status(200).send({user:user});

})

app.put("/user/update",(req,res)=>{
    const{username}=req.query;
    const{name,email} = req.body;
    const newUsersArray = users.map((ele)=>{
        if(ele.name == username){
            return {
                name,email
            }
        }else{
            return ele;
        }
    })
    users = newUsersArray;
    res.status(200).send({
        message:"User updated sucessfully"
    })


})

app.listen(3000,()=>{
    console.log("Server connected")
})