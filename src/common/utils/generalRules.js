//في الفايل دا هنعمل اوبجكت علشان نظبط الuservalidation

import Joi from "joi";
import { GenderEnum } from "../Enum/user.enum.js";

export const general_Rules = {
  email: Joi.string().email({ tlds: { allow: ["com"] } }),
  password: Joi.string().min(5),
  cpassword: Joi.string().valid(Joi.ref("password")).required().messages({
  "any.only": "Passwords do not match",
}),
  userName: Joi.string().insensitive().uppercase(),
  age: Joi.number().min(16).integer().positive(),
  gender: Joi.string().valid(...Object.values(GenderEnum)),
  id: Joi.number().min(16).integer().positive(),
  phone: Joi.number().min(11).integer().positive(),
  fileobject: Joi.object({
    fieldname: Joi.string().required(),
    originalname: Joi.string().required(),
    encoding: Joi.string().required(),
    mimetype: Joi.string()
      .valid("image/jpeg", "image/png", "image/webp")
      .required(),
    destination: Joi.string().required(),
    filename: Joi.string().required(),
    path: Joi.string().required(),
    size: Joi.number()
      // .max(1 * 1024 * 1024)
      .required(),
  }),
};
