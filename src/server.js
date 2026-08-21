import 'dotenv/config';
import { app } from './app.js';
import { connectDB } from './config/db.js';

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`API listening on http://localhost:${PORT}/api/v1`);
      console.log(`Health check -> http://localhost:${PORT}/api/v1/health`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
  });