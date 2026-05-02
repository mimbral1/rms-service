import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

import { requestIdMiddleware } from './shared/middlewares/request-id.middleware.js';
import { errorMiddleware } from './shared/middlewares/error.middleware.js';

import { flowRoutes } from './modules/flow/interfaces/flow.routes.js';
import { requestRoutes } from './modules/request/interfaces/request.routes.js';

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(requestIdMiddleware);
app.use(morgan('dev'));

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'rms-service'
  });
});

app.use('/api/flow', flowRoutes);
app.use('/api/request', requestRoutes);

app.use(errorMiddleware);