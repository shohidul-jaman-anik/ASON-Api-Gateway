import config from "../../../config";
import { HttpService } from "../../../shared/axios";

const GroqAiGetResponse = async (req: any): Promise<any> => {
  const http = HttpService(config.coreServiceUrl);

  const result = await http.post('/get-response', req.body, {
    headers: {
      Authorization: req.headers.authorization,
    },
  });

  return result;
};

export const LlamaAiService = {
  GroqAiGetResponse
};
