import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import studentRoutes from './src/routes/studentsRoutes.js';

dotenv.config();
console.log('PORT from env:', process.env.PORT); // Tambahkan baris ini
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/students', studentRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
