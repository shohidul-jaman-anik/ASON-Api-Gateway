import { NextFunction, Request, Response } from 'express';
import sendResponse from '../../../shared/response';
import { AdminService } from './admin.service';

const getAllBuyer = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AdminService.getAllBuyerServices(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AdminService.deleteUserService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AdminService.getAllUsersService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const updateUserRole = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AdminService.makeAdminService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const getAdmin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AdminService.getAdminServices(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const getUserStatisticsByMonth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AdminService.getUserStatisticsByMonthService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const getAllPayment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AdminService.getAllPaymentService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

export const AdminController = {
  getAllBuyer,
  deleteUser,
  getAllUsers,
  updateUserRole,
  getAdmin,
  getUserStatisticsByMonth,
  getAllPayment
};
