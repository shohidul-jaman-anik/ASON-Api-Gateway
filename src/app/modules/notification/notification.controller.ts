import { NextFunction, Request, Response } from 'express';
import sendResponse from '../../../shared/response';
import { NotificationService } from './notification.service';

const sendNotification = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await NotificationService.sendNotificationService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const getNotification = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await NotificationService.getNotificationService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const sendNotificationById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await NotificationService.getNotificationByIdService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const getNotificationById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await NotificationService.getNotificationByIdService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};
const updateNotificationById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await NotificationService.updateNotificationByIdService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const deleteNotificationById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await NotificationService.deleteNotificationByIdService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const deleteAllNotification = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await NotificationService.deleteAllNotificationService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

export const NotificationController = {
  sendNotification,
  getNotification,
  sendNotificationById,
  getNotificationById,
  updateNotificationById,
  deleteNotificationById,
  deleteAllNotification
};
