import { NextFunction, Request, Response } from 'express';
import sendResponse from '../../../shared/response';
import { Llama4AiService } from './llama4.service';

const Llama4AiGetResponse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await Llama4AiService.Llama4AiGetResponseService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

export const Llama4AiController = {
  Llama4AiGetResponse
};
