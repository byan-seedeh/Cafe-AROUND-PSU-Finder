const express = require('express');
const dotenv = require('dotenv');
const axios = require('axios');
const path = require('path');

// โหลด environment variables จากไฟล์ .env
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// ให้ Express.js ให้บริการไฟล์ static ในโฟลเดอร์ 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint ทดสอบ (หน้าแรก)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Endpoint สำหรับค้นหาตำแหน่งคาเฟ่จากชื่อ
app.get('/geolocation/:name', async (req, res) => {
  const cafeName = req.params.name;
  try {
    const response = await axios.get(`https://api.opencagedata.com/geocode/v1/json`, {
      params: {
        q: cafeName,
        key: process.env.OPENCAGE_API_KEY,
        countrycode: 'TH', // รหัสประเทศไทยคือ 'TH'
        language: 'th' // กำหนดให้ผลลัพธ์เป็นภาษาไทย
      }
    });

    console.log(response.data); // ตรวจสอบข้อมูลที่ได้จาก API

    if (response.data.results.length === 0) {
      return res.status(404).json({ message: 'Location not found' });
    }

    const location = response.data.results[0].geometry;
    res.json(location);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching geolocation data' });
  }
});

// เริ่มต้นเซิร์ฟเวอร์
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
