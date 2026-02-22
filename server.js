const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const app = express();
app.use(express.static("public"));
app.use(express.json());

const upload=multer({dest:"uploads/"}); // save directly in uploads
const DB_FILE="versions.json";
function readDB() {
    if(!fs.existsSync(DB_FILE)) return {};
    try{
        return JSON.parse(fs.readFileSync(DB_FILE));
    }catch{
        return {};
    }
}
function writeDB(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}
// ===== Upload file =====
app.post("/upload", upload.single("file"),(req, res)=>{
    if (!req.file) return res.status(400).send("No file uploaded");
    const db=readDB();
    const name=req.file.originalname;
    if(!db[name])db[name]=[];
    const version=db[name].length + 1;
    const newName=`${path.parse(name).name}_v${version}${path.extname(name)}`;
    fs.renameSync(req.file.path, path.join("uploads", newName));
    db[name].push({ version, file: newName, date: new Date() });
    writeDB(db);
    res.json({message: "Version saved", version});
});
// ===== Get version history =====
app.get("/history/:filename",(req,res)=>{
    const db=readDB();
    res.json(db[req.params.filename]||[]);
});
// ===== Delete version =====
app.delete("/version/:file", (req, res) => {
    const db = readDB();
    const f = req.params.file;
    let found = false;
    for (let name in db) {
        db[name]=db[name].filter(v => {
            if (v.file===f) {
                found=true;
                return false;
            }
            return true;
        });
        if (!db[name].length) delete db[name];
    }
    if (!found) return res.status(404).send("Version not found");
    const filePath = path.join("uploads", f);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    writeDB(db);
    res.send("Version deleted successfully");
});
app.listen(3000, () => console.log("Server running at http://localhost:3000")); //server starts