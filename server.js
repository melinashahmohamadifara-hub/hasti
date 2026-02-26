const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// سرو کردن فایل‌های HTML داخل public
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); 

// ذخیره شماره تلفن
app.post("/save-phone", (req, res) => {
    const phone = req.body.phone;
    if (!phone) return res.status(400).json({ success: false });

    const filePath = path.join(__dirname, "phone.json");
    let numbers = [];
    if (fs.existsSync(filePath)) {
        numbers = JSON.parse(fs.readFileSync(filePath));
    }

    numbers.push(phone);
    fs.writeFileSync(filePath, JSON.stringify(numbers, null, 2));

    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});