import { NextFunction, Request, Response } from 'express';
import sendResponse from '../../../shared/response';
import { QwenAiService } from './qwen.service';

const QwenAiGetResponse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await QwenAiService.QwenAiGetResponseService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};
const QwenQWQAiGetResponse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await QwenAiService.QwenQWQAiGetResponseService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

export const QwenAiController = {
  QwenAiGetResponse,
  QwenQWQAiGetResponse
};
