const cors = require('cors');
const express = require('express');
const fs = require('fs');
const multer = require('multer');
const os = require('os');
const path = require('path');

const PORT = Number(process.env.UPLOAD_SERVER_PORT || 3001);
const uploadsDir = path.join(__dirname, '..', 'uploads');

fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (_req, file, cb) => {
    const extension = path.extname(file.originalname || '') || '.jpg';
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`);
  },
});

const upload = multer({ storage });
const app = express();

app.use(cors());
app.use('/uploads', express.static(uploadsDir));

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: 'Missing image file' });
    return;
  }

  const host = req.get('host');
  res.json({ url: `http://${host}/uploads/${req.file.filename}` });
});

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Upload server running on http://localhost:${PORT}`);
  for (const networkInterface of Object.values(os.networkInterfaces())) {
    for (const address of networkInterface || []) {
      if (address.family === 'IPv4' && !address.internal) {
        console.log(`Phone URL: http://${address.address}:${PORT}`);
      }
    }
  }
});

server.on('error', (error) => {
  console.error('Upload server failed to start:', error);
});

process.on('SIGINT', () => {
  console.log('\nStopping upload server...');
  server.close(() => process.exit(0));
});

setInterval(() => {}, 1 << 30);
