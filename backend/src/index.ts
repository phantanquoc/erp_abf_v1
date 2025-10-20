import express, { Express } from 'express';
import cors from 'cors';
import { env } from '@config/env';
import { errorHandler, notFoundHandler } from '@middlewares/errorHandler';
import authRoutes from '@routes/authRoutes';
import userRoutes from '@routes/userRoutes';
import employeeRoutes from '@routes/employeeRoutes';
import departmentRoutes from '@routes/departmentRoutes';
import positionRoutes from '@routes/positionRoutes';

const app: Express = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  })
);

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/positions', positionRoutes);

// 404 handler
app.use(notFoundHandler);

// Error handler (must be last)
app.use(errorHandler);

// Start server
const PORT = env.PORT;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`Environment: ${env.NODE_ENV}`);
});

export default app;

