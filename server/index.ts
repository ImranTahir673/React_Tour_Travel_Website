import express, { Request, Response, NextFunction } from 'express';
import apiRouter from './routes/api';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// API Routes
app.use('/api', apiRouter);

// Health check endpoint with explicit return type
app.get('/health', (req: Request, res: Response): void => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Typed error handler middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction): void => {
  console.error('Express Error:', err.message);
  res.status(500).json({ success: false, error: err.message });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

export default app;
