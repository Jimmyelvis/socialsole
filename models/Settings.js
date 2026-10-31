const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const SettingsSchema = new Schema({
  homepageHeroImgs: {
    type: [String]
  },
  homepageHeroSettings: {
    type: [String],
    enum: ['single', 'multiple']
  },
  postPageHeroSettings: {
     type: [String],
    enum: ['single', 'multiple']
  },
  postPageHeroImgs: {
    type: [String]
  },
  sneakerPageHeroSettings: {
    type: [String],
    enum: ['single', 'multiple']
  },
  sneakerPageHeroImgs: {
    type: [String]
  },
  articlePageHeroSettings: {
    type: [String],
    enum: ['single', 'multiple']
  },
  articlePageHeroImgs: {
    type: [String]
  },
  profilePageHeroSettings: {
    type: [String],
    enum: ['single', 'multiple']
  },
  profilePageHeroImgs: {
    type: [String]
  },
});

module.exports = mongoose.model('settings', SettingsSchema);