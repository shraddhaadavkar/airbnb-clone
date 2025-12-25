const express = require("express");
// mergeParams: true is required to access :id from parent route
const router = express.Router({ mergeParams: true }); 
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/expressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const mongoose = require("mongoose");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js")


const reviewController = require("../controller/review.js");

//post review route
router.post("/", 
  isLoggedIn,
  validateReview, wrapAsync(reviewController.createReview)); 

//delete reviews route
router.delete("/:reviewId",
  isLoggedIn, 
  isReviewAuthor,
  wrapAsync(reviewController.destroyReview));


  module.exports = router;