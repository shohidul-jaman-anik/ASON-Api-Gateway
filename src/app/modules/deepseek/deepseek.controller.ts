import { NextFunction, Request, Response } from 'express';
import sendResponse from '../../../shared/response';
import { GroqAiService } from './deepseek.service';

const DeepseekAiGetResponse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await GroqAiService.DeepseekAiGetResponseService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

export const DeepseekAiController = {
  DeepseekAiGetResponse
};
