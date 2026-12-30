import express from 'express';
import userRoute from './routes/userRoute';

const app = express();
const port = 3000;

app.use('/api', userRoute);

app.listen(port, () => {
  console.log(`Server is running on http:localhost:${port}`);
});
