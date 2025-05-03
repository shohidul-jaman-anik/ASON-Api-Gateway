import { Request } from 'express';
import { IGenericResponse } from '../../../interfaces/common';
import { CoreService as HttpService } from '../../../shared/axios';

const addAiEndpointService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.post(`/api-endpoint/add-model`, req.body, {
    headers: {
      Authorization: req.headers.authorization
    }
  });

  return result;
};

const getAiSocketEndpointService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.get(`/api-endpoint/all-model-web`);

  return result;
};

const getAiEndpointForAppService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.get(`/api-endpoint/all-model`);

  return result;
};

const updateAiSocketEndpointService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.patch('/api-endpoint/update-model', req.body);

  return result;
};

export const AiEndpointService = {
  addAiEndpointService,
  getAiSocketEndpointService,
  updateAiSocketEndpointService,
  getAiEndpointForAppService
};
