// import config from "../../../config";
import { Request } from 'express';
import { IGenericResponse } from '../../../interfaces/common';
import { CoreService as HttpService } from '../../../shared/axios';

const ProtectCommonRouteService = async (req: Request): Promise<IGenericResponse> => {
  const id = req.body.id;
  const result: IGenericResponse = await HttpService.post(`/support/req-support/${id}`, req.body);

  return result;
};
const verifyAdminService = async (req: Request): Promise<IGenericResponse> => {
  const id = req.body.id;
  const result: IGenericResponse = await HttpService.post(`/support/req-support/${id}`, req.body);

  return result;
};
const registerService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.post(`/auth/register`, req.body);

  return result;
};

const loginService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.post(`/auth/login`, req.body);

  return result;
};
const confirmEmailService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.get(`/support/all-support`);

  return result;
};

const getUserService = async (req: Request): Promise<IGenericResponse> => {
  const { userId } = req.params;
  const result: IGenericResponse = await HttpService.get(`/auth/user/single-user/${userId}`);

  return result;
};
const getUserByEmailService = async (req: Request): Promise<IGenericResponse> => {
  const { userEmail } = req.params;
  const result: IGenericResponse = await HttpService.get(`/auth/user/${userEmail}`);

  return result;
};

const getAllUsersService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.get(`/auth/allUser`);

  return result;
};

const updateUserService = async (req: Request): Promise<IGenericResponse> => {
  const { userId } = req.params;
  const result: IGenericResponse = await HttpService.put(`/auth/update-user/${userId}`, req.body);

  return result;
};

const forgetPasswordService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.post(`/auth/forget-password`, req.body);

  return result;
};
const resetPasswordService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.post(`/auth/reset-password`, req.body);

  return result;
};
const deleteUserAccountService = async (req: Request): Promise<IGenericResponse> => {
  const { id } = req.params;
  const result: IGenericResponse = await HttpService.delete(`/support/delete-support-req/${id}`);

  return result;
};
const deleteUserAccountOTPService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.delete(`/support/bulk-delete`);

  return result;
};
const changePasswordService = async (req: Request): Promise<IGenericResponse> => {
  const { userId } = req.params;
  const result: IGenericResponse = await HttpService.post(`/auth/change-password/${userId}`);

  return result;
};
const sendMailWithMailGunControllerService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.delete(`/support/bulk-delete`);

  return result;
};

export const authService = {
  ProtectCommonRouteService,
  verifyAdminService,
  registerService,
  loginService,
  confirmEmailService,
  getUserService,
  getUserByEmailService,
  getAllUsersService,
  updateUserService,
  forgetPasswordService,
  resetPasswordService,
  deleteUserAccountService,
  deleteUserAccountOTPService,
  changePasswordService,
  sendMailWithMailGunControllerService
};
