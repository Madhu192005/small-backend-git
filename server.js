const express=require("express");
const fs=require("fs");
const app=express();
app.use(express.json());
const FILE="data.json";
/* ---------- GET : View file versions ---------- */
app.get("/files/:name",(req, res) => {
    const data=JSON.parse(fs.readFileSync(FILE));
    const file=data.files.find(f=>f.name===req.params.name);
    if(!file) return res.send("File not found");
    res.json(file);
});
/* ---------- POST : Create file (version 1) ---------- */
app.post("/files",(req,res)=>{
    const data=JSON.parse(fs.readFileSync(FILE));
    data.files.push({
        name:req.body.name,
        versions:[
            {version: 1,content:req.body.content}
        ]
    });
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
    res.send("File created - version 1");
});

/* ---------- PUT : Update file (new version) ---------- */
app.put("/files/:name",(req,res)=>{
    const data=JSON.parse(fs.readFileSync(FILE));
    const file= data.files.find(f=>f.name===req.params.name);
    if (!file) return res.send("File not found");
    const newVersion=file.versions.length + 1;
    file.versions.push({
        version: newVersion,
        content: req.body.content
    });
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
    res.send("New version added");
});
app.listen(3000, () => console.log("Server running"));
