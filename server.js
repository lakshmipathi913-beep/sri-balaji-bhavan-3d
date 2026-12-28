import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = Number(process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const distDir = path.join(__dirname, 'dist');

app.get('/downloads/sri-balaji-bhavan.apk', (_req, res) => {
  res.setHeader('Content-Type', 'application/vnd.android.package-archive');
  res.setHeader('Content-Disposition', 'attachment; filename="Sri-Balaji-Bhavan-3D.apk"');
  res.sendFile(path.join(distDir, 'downloads', 'sri-balaji-bhavan.apk'));
});

app.use(express.static(distDir, { maxAge: '1h', index: false }));

app.get('/healthz', (_req, res) => {
  res.json({ status: 'ok', service: 'sri-balaji-bhavan-3d' });
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(port, host, () => {
  console.log(`Sri Balaji Bhavan live at http://localhost:${port}`);
});
