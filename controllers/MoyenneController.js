const Moyenne = require('../models/Moyenne');

// Create a new moyenne
exports.create = async (req, res) => {
  try {
    const moyenne = new Moyenne(req.body);
    await moyenne.save();
    res.status(201).json({ success: true, data: moyenne });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Get all moyennes
exports.getAllMoyenne = async (req, res) => {
  try {
    const moyennes = await Moyenne.find();
    res.status(200).json({ success: true, count: moyennes.length, data: moyennes });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get a single moyenne by ID
exports.getMoyenneById = async (req, res) => {
  try {
    const moyenne = await Moyenne.findById(req.params.id);
    if (!moyenne) {
      return res.status(404).json({ success: false, error: 'Moyenne not found' });
    }
    res.status(200).json({ success: true, data: moyenne });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update a moyenne
exports.updateMoyenne = async (req, res) => {
  try {
    const moyenne = await Moyenne.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!moyenne) {
      return res.status(404).json({ success: false, error: 'Moyenne not found' });
    }
    res.status(200).json({ success: true, data: moyenne });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Delete a moyenne
exports.deleteMoyenne = async (req, res) => {
  try {
    const moyenne = await Moyenne.findByIdAndDelete(req.params.id);
    if (!moyenne) {
      return res.status(404).json({ success: false, error: 'Moyenne not found' });
    }
    res.status(200).json({ success: true, data: {}, message: 'Moyenne deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};



