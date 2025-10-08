// const express = require('express');
// const dotenv = require('dotenv');
// const axios = require('axios');

// // โหลด environment variables จากไฟล์ .env
// dotenv.config();

// const app = express();
// const port = process.env.PORT || 3000;

// // Endpoint ทดสอบ (หน้าแรก)
// app.get('/', (req, res) => {
//   res.send('Welcome to Cafe Finder API');
// });

// // Endpoint สำหรับค้นหาตำแหน่งคาเฟ่จากชื่อ
// app.get('/geolocation/:name', async (req, res) => {
//   console.log(`Received request for cafe: ${req.params.name}`); // log ที่ช่วยตรวจสอบ
//   const cafeName = req.params.name;
//   try {
//     const response = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json`, {
//       params: {
//         address: cafeName,
//         key: process.env.GOOGLE_MAPS_API_KEY // ใช้ Google Maps API Key จาก .env
//       }
//     });

//     if (response.data.results.length === 0) {
//       return res.status(404).json({ message: 'Location not found' });
//     }

//     const location = response.data.results[0].geometry.location;
//     res.json(location); // ส่งข้อมูลตำแหน่งกลับไปให้ client
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Error fetching geolocation data' });
//   }
// });

// // เริ่มต้นเซิร์ฟเวอร์
// app.listen(port, () => {
//   console.log(`Server running on port ${port}`);
// });


// ให้บริการไฟล์ static (เช่น HTML และ CSS)
app.use(express.static(path.join(__dirname, 'public')));
