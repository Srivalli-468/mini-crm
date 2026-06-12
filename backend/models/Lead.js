const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    source: { type: String, default: 'Website Contact Form' },
    status: { type: String, default: 'New', enum: ['New', 'Contacted', 'Converted'] },
    notes: { type: [String], default: [] }
}, { timestamps: true });

module.exports = mongoose.model('Lead', LeadSchema);