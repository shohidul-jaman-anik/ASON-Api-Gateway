import { NextFunction, Request, Response } from 'express';
import sendResponse from '../../../shared/response';
import { OpenAiService } from './openAi.service';

const Gpt4oMiniGetResponse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await OpenAiService.Gpt4oMiniGetResponseService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

export const openAIAiController = {
  Gpt4oMiniGetResponse
};
