import express from 'express';
import browserUseRoutes from  '../modules/browser-use/browserUse.route';

const router = express.Router();

const moduleRoutes = [
  {
    path: '/',
    routes: browserUseRoutes
  }
];

moduleRoutes.forEach((route) => {
  router.use(route.path, route.routes);
});

export default router;
