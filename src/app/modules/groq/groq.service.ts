// import config from "../../../config";
import { Request } from 'express';
import { IGenericResponse } from '../../../interfaces/common';
import { CoreService as HttpService } from '../../../shared/axios';

const GroqAiGetResponseService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.post('/groq/get-response', req.body);

  return result;
};
const GroqAiGetResponseAnonymousService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.post(
    '/groq/get-response-anonymously',
    req.body,
    {
      headers: {
        Authorization: req.headers.authorization
      }
    }
  );

  return result;
};
const getAiResponsesByUserIdService = async (req: Request): Promise<IGenericResponse> => {
  const { userId } = req.params;
  const result: IGenericResponse = await HttpService.get(`/groq/get-response-from-db/${userId}`);

  return result;
};
const getAiResponsesBySession = async (req: Request): Promise<IGenericResponse> => {
  const { sessionId } = req.params;
  const result: IGenericResponse = await HttpService.get(
    `/groq/get-response-by-sessionid/${sessionId}`
  );

  return result;
};
const deleteOneLlamaAiSession = async (req: Request): Promise<IGenericResponse> => {
  const { objectId } = req.params;
  const result: IGenericResponse = await HttpService.delete(
    `/groq/delete-single-response/${objectId}`
  );

  return result;
};
const deleteAllAiSessionsService = async (req: Request): Promise<IGenericResponse> => {
  const { userId } = req.params;
  const result: IGenericResponse = await HttpService.delete(
    `/groq/delete-all-response-from-db/${userId}`
  );

  return result;
};

export const LlamaAiService = {
  GroqAiGetResponseService,
  GroqAiGetResponseAnonymousService,
  getAiResponsesByUserIdService,
  getAiResponsesBySession,
  deleteOneLlamaAiSession,
  deleteAllAiSessionsService
};
