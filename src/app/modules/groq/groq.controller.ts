import { NextFunction, Request, Response } from 'express';
import sendResponse from '../../../shared/response';
import { LlamaAiService } from './groq.service';

const GroqAiGetResponse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await LlamaAiService.GroqAiGetResponseService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const GroqAiGetResponseAnonymously = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await LlamaAiService.GroqAiGetResponseAnonymousService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};
const LlamaAiGetResponseFromDbByUserId = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await LlamaAiService.getAiResponsesByUserIdService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};
const LlamaAiGetResponseFromDbBySessionId = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await LlamaAiService.getAiResponsesBySession(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};
const deleteOneAiSession = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await LlamaAiService.getAiResponsesBySession(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};
const deleteAllAiSessions = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await LlamaAiService.getAiResponsesBySession(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

export const LlamaAiController = {
  GroqAiGetResponse,
  GroqAiGetResponseAnonymously,
  LlamaAiGetResponseFromDbByUserId,
  LlamaAiGetResponseFromDbBySessionId,
  deleteOneAiSession,
  deleteAllAiSessions
};
