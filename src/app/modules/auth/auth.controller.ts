import { NextFunction, Request, Response } from 'express';
import sendResponse from '../../../shared/response';
import { authService } from './auth.service';

const ProtectCommonRoute = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.ProtectCommonRouteService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const verifyAdmin = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.verifyAdminService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.registerService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.loginService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const confirmEmail = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.confirmEmailService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const getUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.getUserService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const getUserByEmail = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.getUserByEmailService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.getAllUsersService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.updateUserService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const forgetPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.forgetPasswordService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.resetPasswordService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const deleteUserAccount = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.deleteUserAccountService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const deleteUserAccountOTP = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.deleteUserAccountOTPService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const changePassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.changePasswordService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

const sendMailWithMailGunController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await authService.sendMailWithMailGunControllerService(req);
    sendResponse(res, result);
  } catch (error) {
    next(error);
  }
};

export const authController = {
  ProtectCommonRoute,
  verifyAdmin,
  register,
  login,
  confirmEmail,
  getUser,
  getUserByEmail,
  getAllUsers,
  updateUser,
  forgetPassword,
  resetPassword,
  deleteUserAccount,
  deleteUserAccountOTP,
  changePassword,
  sendMailWithMailGunController
};
