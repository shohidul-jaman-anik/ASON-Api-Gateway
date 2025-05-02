import express from 'express';
import { llamaAiRoutes } from '../modules/groq/groq.route';
// import browserUseRoutes from  '../modules/browser-use/browserUse.route';

const router = express.Router();

const moduleRoutes = [
  {
    path: '/groq',
    routes: llamaAiRoutes
  }
  // {
  //   path: '/groq',
  //   routes: llamaAiRoutes
  // }
];

moduleRoutes.forEach((route) => {
  router.use(route.path, route.routes);
});

export default router;
