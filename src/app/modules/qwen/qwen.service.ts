import { Request } from 'express';
import { IGenericResponse } from '../../../interfaces/common';
import { CoreService as HttpService } from '../../../shared/axios';

const QwenAiGetResponseService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.post('/qwen/coder/get-response', req.body);

  return result;
};
const QwenQWQAiGetResponseService = async (req: Request): Promise<IGenericResponse> => {
  const result: IGenericResponse = await HttpService.post('/qwen/qwq/get-response', req.body);

  return result;
};

export const QwenAiService = {
  QwenAiGetResponseService,
  QwenQWQAiGetResponseService
};
