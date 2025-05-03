// import config from "../../../config";
import { Request } from 'express';
import { IGenericResponse } from '../../../interfaces/common';
import { CoreService as HttpService } from '../../../shared/axios';

const sendNotificationService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.post(
    '/notification/send-notification-all',
    req.body
  );

  return result;
};
const getNotificationService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.get('/notification/get-all');

  return result;
};
const sendNotificationByIdService = async (req: Request): Promise<IGenericResponse> => {
  const { userId } = req.params;
  const result: IGenericResponse = await HttpService.post(`/notification/user/${userId}`, req.body);

  return result;
};
const getNotificationByIdService = async (req: Request): Promise<IGenericResponse> => {
  const { userId } = req.params;
  const result: IGenericResponse = await HttpService.get(
    `/notification/get-notification/${userId}`
  );

  return result;
};
const updateNotificationByIdService = async (req: Request): Promise<IGenericResponse> => {
  const { notificationId } = req.params;
  const result: IGenericResponse = await HttpService.put(
    `/notification/update/${notificationId}`,
    req.body
  );

  return result;
};
const deleteNotificationByIdService = async (req: Request): Promise<IGenericResponse> => {
  const { notificationId } = req.params;
  const result: IGenericResponse = await HttpService.delete(
    `/notification/delete/${notificationId}`
  );

  return result;
};
const deleteAllNotificationService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.delete(`/notification/delete-all`);

  return result;
};

export const NotificationService = {
  sendNotificationService,
  getNotificationService,
  sendNotificationByIdService,
  getNotificationByIdService,
  updateNotificationByIdService,
  deleteNotificationByIdService,
  deleteAllNotificationService
};
