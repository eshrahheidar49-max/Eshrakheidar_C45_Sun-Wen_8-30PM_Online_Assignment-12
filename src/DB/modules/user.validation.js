//جوا الفايل دا هنحط كل الاسكيما بتاعة اليورز
import joi from "joi";
import { general_Rules } from "../../common/utils/generalRules.js";
import Joi from "joi";

export const signUpSchema = {
  body: joi
    .object({
      userName: general_Rules.userName.required(),
      email: general_Rules.email.required(),

      password: general_Rules.password.required(),
      cpassword: general_Rules.cpassword.required,
      age: general_Rules.age,
      gender: general_Rules.gender,
      phone: general_Rules.phone.required(),
    })
    .required(),
  // دا في حالة اني بستخدم single
  file: general_Rules.fileobject.required(),
  // في حالة اني بستخدم array
  // files: joi.array().max(2).items(general_Rules.fileobject).required(),
  // // في حالة اني بستخدم fields
  // files: joi
  //   .object({
  //     profilePicture: joi.array().max(1).items(general_Rules.fileobject),
  //     coverpicture: joi.array().max(4).items(general_Rules.fileobject),
  //   })
  //   .required(),
};
export const signInSchema = {
  body: joi
    .object({
      email: general_Rules.email.required(),
      password: general_Rules.password.required(),
    })
    .required(),
};
export const shareProfileSchema = {
  params: joi
    .object({
      id: general_Rules.id.required(),
    })
    .required(),
};
export const updateProfileSchema = {
  body: joi
    .object({
      firstName: general_Rules.userName.required(),
      lastName: general_Rules.userName.required(),

      gender: general_Rules.gender.required(),
      phone: general_Rules.phone.required(),
    })
    .required(),
};
export const updatePasswordSchema = {
  body: joi
    .object({
      oldPassword: general_Rules.password.required(),
      newPassword: general_Rules.password.required(),
      cPassword: Joi.string().valid(Joi.ref("newPassword")).required().messages({
        "any.only": "Passwords do not match",
        // لاني عايزاه يبقي زي الباسورد الجديد
      }),
    })
    .required(),
};
