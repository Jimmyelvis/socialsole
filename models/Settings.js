const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const SettingsSchema = new Schema({
  homepageHeroImgs: {
    type: [String]
  },
  homepageHeroSettings: {
    type: [String],
    enum: ['single', 'multiple']
  }
});

module.exports = mongoose.model('settings', SettingsSchema);