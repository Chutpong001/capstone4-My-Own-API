# capstone4-My-Own-API
🧠 Anime Character Info App

โปรเจกต์นี้เป็นเว็บแอปพลิเคชันที่สร้างด้วย Node.js + Express + EJS
โดยมีการเชื่อมต่อกับ External REST API (AnimeDB via RapidAPI) เพื่อดึงข้อมูลตัวละครอนิเมะ เช่น ชื่อ รูปภาพ ฉายา และรายละเอียดอื่น ๆ แล้วนำมาแสดงผลแบบไดนามิกบนหน้าเว็บ

📂 โครงสร้างโปรเจกต์
project/
│
├── public/                # เก็บ static files เช่น CSS, รูปภาพ, JS ฝั่ง client
│   └── style.css
│
├── views/                 # เก็บไฟล์ template ของ EJS
│   └── index.ejs
│
├── index.js               # main server file (Express app)
│
├── package.json
└── README.md

⚙️ ขั้นตอนการพัฒนา

สร้างโฟลเดอร์ public เพื่อเก็บ static file อย่างเช่น style.css
สร้างไฟล์ index.js สำหรับเป็นจุดเริ่มต้นของเซิร์ฟเวอร์
ติดตั้ง dependencies หลักด้วย npm
npm install express axios body-parser ejs nodemon
ตั้งค่าใน package.json
"type": "module"

เพื่อให้สามารถใช้คำสั่ง import แทน require() ได้

import และเริ่มต้นเซิร์ฟเวอร์

import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3100;


ตั้งค่า view engine และ static file

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

เชื่อมต่อกับ External API (RapidAPI)
โดยใช้ axios และแนบ header ดังนี้เพื่อยืนยันตัวตน (API Key Authorization):

const config = {
  headers: {
    'x-rapidapi-host': 'animedb1.p.rapidapi.com',
    'x-rapidapi-key': 'YOUR_API_KEY'
  }
};


เรียก API และส่งข้อมูลให้ EJS render

app.get("/", async (req, res) => {
  const result = await axios.get("https://animedb1.p.rapidapi.com/top/characters", config);
  res.render("index.ejs", { hero: result.data.data });
});


เริ่มเซิร์ฟเวอร์

nodemon index.js


จากนั้นเปิดเว็บที่
👉 http://localhost:3100
