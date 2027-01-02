import 'dotenv/config';
import express from 'express';
import authRoute from './routes/authRoute';
import AppError from './utils/appEror';
import { globalErrorHandler } from './middleware/errorMiddleware';

const app = express();
const port = 3000;

app.use(express.json());
app.use('/api/auth', authRoute);

app.use((req, res, next) => {
  next(new AppError('Endpoint tidak ditemukan', 404));
});

app.use(globalErrorHandler);

app.listen(port, () => {
  console.log(`Server is running on http:localhost:${port}`);
});
