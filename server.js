const express=require("express");
const app=express();
const PORT=3000;
app.use(express.json()); //middleware
let users=[
  {id:1,name:"Madhu",age:21},
  {id:2,name:"Arun",age:22}
];
app.get("/users",(req,res)=>{ // GET - Read all users
  res.json(users);
});
app.get("/users/:id",(req,res)=>{
  const user=users.find(u=>u.id==req.params.id); //GET - Read single user
  if(!user)
    return res.status(404).json({ message: "User not found" });
  res.json(user);
});
app.post("/users",(req,res) => { // POST - Create user
  const{name,age}=req.body;
  const newUser={
    id: users.length + 1,
    name,
    age
  };
  users.push(newUser);
  res.status(201).json({
    message: "User created",
    user: newUser
  });
});
app.put("/users/:id", (req, res) => { // PUT - Update user
  const user = users.find(u => u.id == req.params.id);
  if (!user)
    return res.status(404).json({ message: "User not found" });
  user.name = req.body.name || user.name;
  user.age = req.body.age || user.age;
  res.json({
    message: "User updated",
    user
  });
});
app.delete("/users/:id", (req, res) => { // DELETE - Remove user
  const index = users.findIndex(u => u.id == req.params.id);
  if (index === -1)
    return res.status(404).json({ message: "User not found" });
  users.splice(index, 1);
  res.json({ message: "User deleted" });
});
// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
