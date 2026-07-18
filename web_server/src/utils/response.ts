import { Response } from 'express';

interface ResponseOptions {
  success?: boolean;
  message?: string;
  data?: any;
  error?: any;
}

export const createResponse = (
  res: Response,
  statusCode: number,
  message: string,
  data?: any,
  error?: any
): Response => {
  const response: ResponseOptions = {
    success: statusCode >= 200 && statusCode < 300,
    message
  };

  if (data) response.data = data;
  if (error) response.error = error;

  return res.status(statusCode).json(response);
};