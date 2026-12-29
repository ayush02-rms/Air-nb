const Joi = require('joi');

module.exports.listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        price: Joi.number().required().min(0),
        image: Joi.string().allow("",null),
        location: Joi.string().required(),
        country: Joi.string().required()
    }).required()
});

// server siocket ke liye schema.js me ye code likha h jisse ki validation ho sake aur agar validation fail hota h toh error throw ho jaye aur usko handle karne ke liye ExpressError class ka use kiya h
// Joi is a popular validation library for JavaScript that allows you to define schemas for your data and validate them against those schemas. In this code, we are defining a schema for a "listing" object that has several required fields, including title, description, price, location, and country. The image field is optional and can be an empty string or null. The schema is then exported for use in other parts of the application.
// delete clinet side validation and use server side validation using joi and express error class
// eg form me  delete novalidate attribute and use joi validation in app.js file and throw error using ExpressError class


module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment: Joi.string().required()
    }).required()
});
