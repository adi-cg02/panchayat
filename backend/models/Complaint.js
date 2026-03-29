const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  audioNote: {
    type: String,
    default: null // Will store base64 string or URL
  },
  category: {
    type: String,
    required: true,
    enum: [
      'Water problem', 'Plumbing issue', 'Electricity issue',
      'Garbage collection', 'Road damage', 'Street light issue',
      'Security issue', 'Drainage problem', 'Others'
    ]
  },
  status: {
    type: String,
    required: true,
    enum: ['Pending', 'In Progress', 'Resolved'],
    default: 'Pending'
  },
  userName: {
    type: String,
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Complaint', ComplaintSchema);
