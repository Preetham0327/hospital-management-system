const express = require('express');
const router = express.Router();
const { getPatients, getPatientById, createPatient, updatePatient, deletePatient } = require('../controllers/patientController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', protect, getPatients);
router.get('/:id', protect, getPatientById);
router.post('/', protect, upload.single('image'), createPatient);
router.put('/:id', protect, upload.single('image'), updatePatient);
router.delete('/:id', protect, protect, deletePatient);

module.exports = router;
