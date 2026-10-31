const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const passport = require("passport");

const Settings = require("../../models/Settings");

// @route   GET api/settings
// @desc    Get all settings
// @access  Public
router.get("/", (req, res) => {
  Settings.find()
    .then(settings => res.json(settings))
    .catch(err => res.status(404).json({ nosettingsfound: "No settings found" }));
});

// @route   POST api/settings/homepage-hero-img
// @desc    Add a new homepage hero image
// @access  Private
router.post("/homepage-hero-img", (req, res) => {
  const newImg = req.body.img;
  Settings.findOne()
    .then(settings => {
      if (settings) {
        settings.homepageHeroImgs.push(newImg);
        settings.save().then(updatedSettings => res.json(updatedSettings));
      } else {
        const newSettings = new Settings({
          homepageHeroImgs: [newImg]
        });
        newSettings.save().then(settings => res.json(settings));
      }
    })
    .catch(err => res.status(404).json({ nosettingsfound: "No settings found" }));
});

// @route   POST api/settings/homepage-hero-img-change
// @desc    Change an existing homepage hero image
// @access  Private
router.post("/homepage-hero-img-change", (req, res) => {
  const { oldImg, newImg } = req.body;
  Settings.findOne()
    .then(settings => {
      if (settings) {
        const index = settings.homepageHeroImgs.indexOf(oldImg);
        if (index !== -1) {
          settings.homepageHeroImgs[index] = newImg;
          settings.save().then(updatedSettings => res.json(updatedSettings));
        } else {
          res.status(404).json({ imgnotfound: "Old image not found" });
        }
      } else {
        res.status(404).json({ nosettingsfound: "No settings found" });
      }
    })
    .catch(err => res.status(404).json({ nosettingsfound: "No settings found" }));
});

// @desc  Page hero image management for the pages that are not the homepage, uses a case statement to determine which page the image belongs to. If the page is not recognized, it returns an error.
// @route   POST api/settings/page-hero-img
// @desc    Add a new page hero image
// @access  Private

router.post("/page-hero-img", (req, res) => {
  const { page, img } = req.body;
  Settings.findOne()
    .then(settings => {
      if (settings) {
        switch (page) {
          case "post":
            settings.postPageHeroImgs.push(img);
            break;
          case "sneaker":
            settings.sneakerPageHeroImgs.push(img);
            break;
          case "article":
            settings.articlePageHeroImgs.push(img);
            break;
          case "profile":
            settings.profilePageHeroImgs.push(img);
            break;
          default:
            return res.status(400).json({ invalidpage: "Invalid page specified" });
        }
        settings.save().then(updatedSettings => res.json(updatedSettings));
      } else {
        res.status(404).json({ nosettingsfound: "No settings found" });
      }
    })
    .catch(err => res.status(404).json({ nosettingsfound: "No settings found" }));
});





// @route   DELETE api/settings/homepage-hero-img
// @desc    Delete an existing homepage hero image
// @access  Private
router.delete("/homepage-hero-img", (req, res) => {
  const imgToDelete = req.body.img;
  Settings.findOne()
    .then(settings => {
      if (settings) {
        const index = settings.homepageHeroImgs.indexOf(imgToDelete);
        if (index !== -1) {
          settings.homepageHeroImgs.splice(index, 1);
          settings.save().then(updatedSettings => res.json(updatedSettings));
        } else {
          res.status(404).json({ imgnotfound: "Image not found" });
        }
      } else {
        res.status(404).json({ nosettingsfound: "No settings found" });
      }
    })
    .catch(err => res.status(404).json({ nosettingsfound: "No settings found" }));
});

module.exports = router;