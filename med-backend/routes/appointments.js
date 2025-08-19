const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const auth = require('../middleware/authmid');

router.post('/', auth, async (req, res) => {
  try {
    const { doctorId, date, reason } = req.body;
    const appt = new Appointment({
      doctor: doctorId,
      patient: req.user.id,
      date,
      reason
    });
    await appt.save();
    res.status(201).json(appt);
  } catch (err) {
    console.error('Error booking appointment', err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const { role, id } = req.user;
    let query = {};
    if (role === 'Doctor') query.doctor = id;
    else query.patient = id;

    const appts = await Appointment.find(query)
      .populate('doctor', 'name email specialization')
      .populate('patient', 'name email phone')
      .sort({ date: 1 });
    res.json(appts);
  } catch (err) {
    console.error('Error fetching appointments', err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.patch('/:id', auth, async (req, res) => {
  try {
    const appt = await Appointment.findById(req.params.id);
    if (!appt) return res.status(404).json({ message: 'Appointment not found' });

    const { role, id: userId } = req.user;
    if (role === 'Doctor' && appt.doctor.toString() !== userId) {
      return res.status(403).json({ message: 'Not allowed' });
    }
    if (role === 'Patient' && appt.patient.toString() !== userId) {
      return res.status(403).json({ message: 'Not allowed' });
    }

    const { status, date, reason } = req.body;
    if (status) appt.status = status;
    if (date) appt.date = date;
    if (reason) appt.reason = reason;

    const updated = await appt.save();
    res.json(updated);
  } catch (err) {
    console.error('Error updating appointment', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
