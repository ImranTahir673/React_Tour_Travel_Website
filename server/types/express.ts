import { Request, Response, NextFunction } from 'express';
import { ApiResponse, QueryFilter } from '../../src/types';

// Typed Express Request Handler using Generic ApiResponse<T>
export type TypedRequestHandler<ReqParams = Record<string, string>, ResBody = unknown, ReqBody = unknown, ReqQuery = Record<string, string>> = (
  req: Request<ReqParams, ResBody, ReqBody, ReqQuery>,
  res: Response<ApiResponse<ResBody>>,
  next: NextFunction
) => void | Promise<void>;

// Helper function using Generic type T to construct a standard API response object
export function createApiResponse<T>(data: T, message?: string, success: boolean = true): ApiResponse<T> {
  return {
    success,
    message,
    data,
    timestamp: new Date().toISOString()
  };
}

// Generic filtering helper demonstrating type narrowing and generics
export function filterItems<T extends object>(
  items: T[],
  filter: QueryFilter<T>
): T[] {
  return items.filter((item) => {
    return Object.entries(filter).every(([key, value]) => {
      if (value === undefined || value === '') return true;
      const itemValue = item[key as keyof T];
      if (typeof itemValue === 'string' && typeof value === 'string') {
        return itemValue.toLowerCase().includes(value.toLowerCase());
      }
      return itemValue === value;
    });
  });
}
