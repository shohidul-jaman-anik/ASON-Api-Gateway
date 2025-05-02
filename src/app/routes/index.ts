import express from 'express';
import { geminiAiRoutes } from '../modules/gemini/gemini.route';
import { llamaAiRoutes } from '../modules/groq/groq.route';
// import browserUseRoutes from  '../modules/browser-use/browserUse.route';

const router = express.Router();

const moduleRoutes = [
  {
    path: '/groq',
    routes: llamaAiRoutes
  },
  {
    path: '/gemini',
    routes: geminiAiRoutes
  }
];

moduleRoutes.forEach((route) => {
  router.use(route.path, route.routes);
});

export default router;
