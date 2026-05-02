import cors from 'cors';
import express from 'express';
import routes from './routes/index.js';
import errorHandler from './middlewares/errorHandler.js';
import notFound from './middlewares/notFound.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Task Management API is running'
  });
});

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

export default app;
