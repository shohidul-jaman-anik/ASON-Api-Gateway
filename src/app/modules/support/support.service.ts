// import config from "../../../config";
import { Request } from 'express';
import { IGenericResponse } from '../../../interfaces/common';
import { CoreService as HttpService } from '../../../shared/axios';

const reqForSupportService = async (req: Request): Promise<IGenericResponse> => {
  const id = req.body.id;
  const result: IGenericResponse = await HttpService.post(`/support/req-support/${id}`, req.body);

  return result;
};
const getAllSupportService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.get(`/support/all-support`);

  return result;
};

const getAllSupportServiceById = async (req: Request): Promise<IGenericResponse> => {
  const { id } = req.params;
  const result: IGenericResponse = await HttpService.get(`/support/${id}`);

  return result;
};

const updateSupportReqService = async (req: Request): Promise<IGenericResponse> => {
  const { id } = req.params;
  const result: IGenericResponse = await HttpService.patch(
    `/support/update-support-req/${id}`,
    req.body
  );

  return result;
};
const deleteSupportReqService = async (req: Request): Promise<IGenericResponse> => {
  const { id } = req.params;
  const result: IGenericResponse = await HttpService.delete(`/support/delete-support-req/${id}`);

  return result;
};
const bulkDeleteSupportReqService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.delete(`/support/bulk-delete`);

  return result;
};

export const supportService = {
  reqForSupportService,
  getAllSupportServiceById,
  getAllSupportService,
  updateSupportReqService,
  deleteSupportReqService,
  bulkDeleteSupportReqService
};
