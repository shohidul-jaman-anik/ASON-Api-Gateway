import { Request } from 'express';
import { IGenericResponse } from '../../../interfaces/common';
import { CoreService as HttpService } from '../../../shared/axios';

const DeepseekAiGetResponseService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.post('/deepseek/get-response', req.body);

  return result;
};

export const GroqAiService = {
  DeepseekAiGetResponseService
};
