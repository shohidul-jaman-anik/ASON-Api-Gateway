import express from 'express';
import { adminRoutes } from '../modules/admin/admin.route';
import { aiModelEndpointRoutes } from '../modules/aiModelServices/aiEndpoint.route';
import { deepseekAiRoutes } from '../modules/deepseek/deepseek.route';
import { geminiAiRoutes } from '../modules/gemini/gemini.route';
import { llamaAiRoutes } from '../modules/groq/groq.route';
import { llama4AiRoutes } from '../modules/Llama4/llama4.route';
import { notificationRoutes } from '../modules/notification/notification.route';
import { openAIAiRoutes } from '../modules/openAi/openAi.route';
import { qwenAiRoutes } from '../modules/qwen/qwen.route';
import { supportRoutes } from '../modules/support/support.route';
import { authRoutes } from '../modules/auth/auth.route';
// import browserUseRoutes from  '../modules/browser-use/browserUse.route';

const router = express.Router();

const moduleRoutes = [
  {
    path: '/admin',
    routes: adminRoutes
  },
  {
    path: '/auth',
    routes: authRoutes,
  },
  {
    path: '/notification',
    routes: notificationRoutes
  },
  {
    path: '/support',
    routes: supportRoutes,
  },
  {
    path: '/groq',
    routes: llamaAiRoutes
  },
  {
    path: '/gemini',
    routes: geminiAiRoutes
  },
  {
    path: '/deepseek',
    routes: deepseekAiRoutes
  },
  {
    path: '/llama4',
    routes: llama4AiRoutes
  },
  {
    path: '/openai',
    routes: openAIAiRoutes
  },
  {
    path: '/api-endpoint',
    routes: aiModelEndpointRoutes
  },
  {
    path: '/qwen',
    routes: qwenAiRoutes
  }
];

moduleRoutes.forEach((route) => {
  router.use(route.path, route.routes);
});

export default router;
