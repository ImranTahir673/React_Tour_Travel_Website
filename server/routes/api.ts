import { Router, Request, Response, NextFunction } from 'express';
import { services, destinations, testimonials } from '../../src/data/data';
import { ServiceItem, Destination, Testimonial, ApiResponse } from '../../src/types';
import { createApiResponse, filterItems } from '../types/express';

const apiRouter = Router();

/**
 * GET /api/services - Retrieve all travel services
 * Express routes explicitly typed with TypeScript
 */
apiRouter.get('/services', (req: Request, res: Response<ApiResponse<ServiceItem[]>>) => {
  const response = createApiResponse<ServiceItem[]>(services, 'Services retrieved successfully');
  res.json(response);
});

/**
 * GET /api/destinations - Retrieve destinations with optional search filtering
 */
apiRouter.get('/destinations', (req: Request<{}, {}, {}, { search?: string; location?: string }>, res: Response<ApiResponse<Destination[]>>) => {
  const { search, location } = req.query;
  let result = [...destinations];

  if (search) {
    result = filterItems(result, { title: search });
  }

  if (location) {
    result = filterItems(result, { location });
  }

  const response = createApiResponse<Destination[]>(result, `Found ${result.length} destination(s)`);
  res.json(response);
});

/**
 * GET /api/destinations/:id - Retrieve destination by ID with parameter type enforcement
 */
apiRouter.get('/destinations/:id', (req: Request<{ id: string }>, res: Response<ApiResponse<Destination | null>>) => {
  const destId = parseInt(req.params.id, 10);
  const found = destinations.find((d: Destination) => d.id === destId);

  if (!found) {
    res.status(404).json(createApiResponse<null>(null, 'Destination not found', false));
    return;
  }

  res.json(createApiResponse<Destination>(found, 'Destination retrieved successfully'));
});

/**
 * GET /api/testimonials - Retrieve all testimonials
 */
apiRouter.get('/testimonials', (req: Request, res: Response<ApiResponse<Testimonial[]>>) => {
  const response = createApiResponse<Testimonial[]>(testimonials, 'Testimonials retrieved successfully');
  res.json(response);
});

export default apiRouter;
