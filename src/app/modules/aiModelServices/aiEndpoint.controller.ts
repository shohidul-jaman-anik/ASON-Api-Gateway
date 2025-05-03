import { NextFunction, Request, Response } from 'express';
import sendResponse from '../../../shared/response';
import { AiEndpointService } from './aiEndpoint.service';

const addAiEndpoint = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AiEndpointService.addAiEndpointService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const getAiEndpointForApp = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AiEndpointService.getAiEndpointForAppService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const getWebAiEndpoint = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AiEndpointService.getAiSocketEndpointService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const updateWebAiEndpoint = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AiEndpointService.updateAiSocketEndpointService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

export const AiEndpointsController = {
  getWebAiEndpoint,
  updateWebAiEndpoint,
  addAiEndpoint,
  getAiEndpointForApp
};
