import { Router } from 'express';

import { submitInquiry } from '../controllers/contact.controller.js';
import validate from '../middleware/validate.js';
import contactSchema from '../validators/contact.schema.js';

const router = Router();

router.post('/', validate(contactSchema), submitInquiry);
router.all('/', (_req, res) => {
  res.status(405).json({
    error: {
      message: 'Method not allowed',
    },
  });
});

export default router;
