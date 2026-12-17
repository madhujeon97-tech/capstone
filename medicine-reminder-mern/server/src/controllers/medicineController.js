import mongoose from 'mongoose';
import Medicine from '../models/Medicine.js';

const fields = ['medicineName', 'dosage', 'date', 'time', 'notes'];
function validatePayload(body) {
  if (!body.medicineName?.trim() || !body.dosage?.trim() || !body.date || !body.time) return 'Medicine name, dosage, date and time are required.';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(body.date)) return 'Enter a valid date.';
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(body.time)) return 'Enter a valid time.';
  return null;
}

export async function listMedicines(req, res) {
  const medicines = await Medicine.find({ user: req.user._id }).sort({ date: 1, time: 1, createdAt: -1 });
  res.json({ medicines });
}

export async function createMedicine(req, res) {
  const issue = validatePayload(req.body);
  if (issue) return res.status(400).json({ message: issue });
  const data = Object.fromEntries(fields.map(key => [key, req.body[key] ?? '']));
  const medicine = await Medicine.create({ ...data, user: req.user._id });
  res.status(201).json({ medicine });
}

export async function updateMedicine(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid medicine ID.' });
  const medicine = await Medicine.findOne({ _id: req.params.id, user: req.user._id });
  if (!medicine) return res.status(404).json({ message: 'Medicine not found.' });
  const merged = { ...medicine.toObject(), ...req.body };
  const issue = validatePayload(merged);
  if (issue) return res.status(400).json({ message: issue });
  for (const key of fields) if (req.body[key] !== undefined) medicine[key] = req.body[key];
  await medicine.save();
  res.json({ medicine });
}

export async function markTaken(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid medicine ID.' });
  const medicine = await Medicine.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, { status: 'Taken' }, { new: true, runValidators: true });
  if (!medicine) return res.status(404).json({ message: 'Medicine not found.' });
  res.json({ medicine });
}

export async function deleteMedicine(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid medicine ID.' });
  const medicine = await Medicine.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!medicine) return res.status(404).json({ message: 'Medicine not found.' });
  res.json({ message: 'Medicine deleted successfully.' });
}
