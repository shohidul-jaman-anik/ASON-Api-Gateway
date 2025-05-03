import express from 'express';
import { AdminController } from './admin.controller';
const router = express.Router();

router.route('/update-user-role/:id').put(AdminController.updateUserRole);

router.route('/delete-user/:objectId').delete(AdminController.deleteUser);

router.route('/buyer/all-user').get(AdminController.getAllBuyer);

router.route('/all-user').get(AdminController.getAllUsers);

router.route('/all-payment').get(AdminController.getAllPayment);

router.route('/admin/:email').get(AdminController.getAdmin);

router.route('/all-user/statistics').get(AdminController.getUserStatisticsByMonth);

export const adminRoutes = router;
