import { NextFunction, Request, Response } from 'express';
import sendResponse from '../../../shared/response';
import { supportService } from './support.service';

const reqForSupport = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await supportService.reqForSupportService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const getAllSupportReq = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await supportService.getAllSupportService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const getSupportById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await supportService.getAllSupportServiceById(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const updateSupportReq = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await supportService.updateSupportReqService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const deleteSupportReq = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await supportService.deleteSupportReqService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const bulkDeleteSupportReq = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await supportService.bulkDeleteSupportReqService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

export const SupportController = {
  reqForSupport,
  getAllSupportReq,
  getSupportById,
  updateSupportReq,
  deleteSupportReq,
  bulkDeleteSupportReq
};
