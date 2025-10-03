const express = require('express');
const app = express();
const port = 3000;

// API đầu tiên: Trả về trạng thái server
app.get('/', (req, res) => {
  res.json({
    status: 'API is ready for work!',
    message: 'This is the first status API.'
  });
});

// Khởi động server
app.listen(port, () => {
  console.log(`✅ Server is listening at http://localhost:${port}`);
  console.log('Press Ctrl + C to stop the server.');
});