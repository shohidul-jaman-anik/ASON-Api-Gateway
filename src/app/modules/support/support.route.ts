import express from 'express';
import { SupportController } from './support.controller';
const router = express.Router();

router.route('/req-support/:id').post(SupportController.reqForSupport);

router.route('/:id').get(SupportController.getSupportById);
router.route('/update-support-req/:id').patch(SupportController.updateSupportReq);
router.route('/delete-support-req/:id').delete(SupportController.deleteSupportReq);

router.route('/all-support').get(SupportController.getAllSupportReq);

router.route('/bulk-delete').delete(SupportController.bulkDeleteSupportReq);

export const supportRoutes = router;
