// import config from "../../../config";
import { Request } from 'express';
import { IGenericResponse } from '../../../interfaces/common';
import { CoreService as HttpService } from '../../../shared/axios';

const getAllUsersService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.get('/admin/all-user', req.body);

  return result;
};
const getAllBuyerServices = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.get('/admin/buyer/all-user');

  return result;
};

const makeAdminService = async (req: Request): Promise<IGenericResponse> => {
  const { id } = req.params;
  const result: IGenericResponse = await HttpService.put(`/admin/update-user-role/${id}`);

  return result;
};

const deleteUserService = async (req: Request): Promise<IGenericResponse> => {
  const { objectId } = req.params;
  const result: IGenericResponse = await HttpService.delete(`/admin/delete-user/${objectId}`);

  return result;
};
const getAdminServices = async (req: Request): Promise<IGenericResponse> => {
  const { email } = req.params;
  const result: IGenericResponse = await HttpService.get(`/admin/admin/${email}`);

  return result;
};
const getUserStatisticsByMonthService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.get(`/admin/all-user/statistics`);

  return result;
};
const getAllPaymentService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.get(`/admin/all-payment`);

  return result;
};

export const AdminService = {
  getAllUsersService,
  getAllBuyerServices,
  makeAdminService,
  deleteUserService,
  getAdminServices,
  getUserStatisticsByMonthService,
  getAllPaymentService
};
