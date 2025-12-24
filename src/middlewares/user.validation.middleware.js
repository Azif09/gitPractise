import Joi from "joi";
import { response } from "../utils/response.utils.js";

export const signUpValidator = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string()
      .min(3)
      .max(25)
      .custom((value, helper) => {
        if (value.split("").some((c) => !isNaN(c) && c !== " ")) {
          return helper.message("Name must not contain numbers");
        }

        return value;
      })
      .required()
      .messages({
        "string.empty": "Name must not be empty",
        "any.required": "Name is required",
      }),

    email: Joi.string().email().required().messages({
      "string.empty": "Email is required.",
      "string.email": "Please enter a valid email address.",
    }),

    password: Joi.string().min(8).max(12).required().messages({
      "string.base": "Password must be a text value.",
      "string.empty": "Password is required.",
      "string.min": "Password must be at least {#limit} characters long.",
      "string.max":"Password is too much long",
      "any.required": "Password is mandatory.",
    }),

    countryCode: Joi.string()
      .custom((value, helper) => {
        if (!value.startsWith("+"))
          return helper.message("Country code must start with +");

        const num = value.slice(1);

        if (isNaN(num))
          return helper.message("Country code must contain only numbers");

        if (num.length < 1 || num.length > 3)
          return helper.message("Country code must be 1 to 3 digits");

        return value;
      })
      .required(),

    phone: Joi.string()
      .custom((v, helper) => {
        if (!v) return helper.message("Phone is required");

        if (isNaN(v)) return helper.message("Phone must contain only numbers");

        if (v.length !== 10)
          return helper.message("Phone must be exactly 10 digits");

        return v;
      })
      .required(),
  });

  const { error } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    const msg = error.details[0].message;
    return res.status(400).send(response(400, msg));
  }

  next();
};

export const updateUserValidator = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().min(3).max(25),
    email: Joi.string().email(),
    password: Joi.string().min(8),
    phone: Joi.string()
      .min(10)
      .max(10)
      .custom((v, helper) => {
        if (isNaN(v)) return helper.message("Phone must contain only numbers");
        return v;
      }),
  });

  const { error } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    const message = error.details[0].message;

    return res.status(400).send(response(400, message, {}));
  }

  next();
};
