//جوا الفايل دا هنحط كل الاسكيما بتاعة اليورز
import joi from "joi";
import { GenderEnum } from "../../common/Enum/user.enum.js";

export const signUpSchema = {
  body: joi
    .object({
      userName: joi.string().valid("Ahmed").insensitive().uppercase().required(),
      email: joi.string().email({tlds:{allow:["outlook"]}}).required(),
      //tdls مهم ذاكريه
      password: joi.string().min(5),
      age: joi.number().min(16).integer().positive(),
      gender: joi.string().valid(...Object.values(GenderEnum)),
     // DOB:joi.date(),
      skills:joi.array().items(joi.object({
        name:joi.string(),
        level:joi.string()
      })).required(),
      favskill:joi.object().valid(joi.in("skills")).required()
    })
    .required(),
  // query: joi
  //   .object({
  //     x: joi.number().min(5).required(),
  //   })
  //   .required(),
};
export const signInSchema = {
  body: joi
    .object({
      // userName: joi.string().min(10).max(40).required(),
      email: joi.string().required(),
      password: joi.string().min(5).required(),
    })
    .required(),
};

//دا الشكل القديم
//   export const signInSchema = joi
//   .object({
//     // userName: joi.string().min(10).max(40).required(),
//     email: joi.string(),
//     password: joi.string().min(5),
//   })
//   .required();
