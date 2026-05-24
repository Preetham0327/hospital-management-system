const express = require('express');
const router = express.Router();
const { getDoctors, createDoctor, updateDoctor, deleteDoctor } = require('../controllers/doctorController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', protect, getDoctors);
router.post('/', protect, admin, upload.single('image'), createDoctor);
router.put('/:id', protect, admin, upload.single('image'), updateDoctor);
router.delete('/:id', protect, admin, deleteDoctor);

module.exports = router;
