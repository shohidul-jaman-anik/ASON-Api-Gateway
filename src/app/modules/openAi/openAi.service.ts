import { Request } from 'express';
import { IGenericResponse } from '../../../interfaces/common';
import { CoreService as HttpService } from '../../../shared/axios';

const Gpt4oMiniGetResponseService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.post('/openai/get-response', req.body);

  return result;
};

export const OpenAiService = {
  Gpt4oMiniGetResponseService
};
