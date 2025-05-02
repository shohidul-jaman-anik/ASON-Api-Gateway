import { Request } from 'express';
import { IGenericResponse } from '../../../interfaces/common';
import { CoreService as HttpService } from '../../../shared/axios';

const Llama4AiGetResponseService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.post('/llama4/get-response', req.body);

  return result;
};

export const Llama4AiService = {
  Llama4AiGetResponseService
};
