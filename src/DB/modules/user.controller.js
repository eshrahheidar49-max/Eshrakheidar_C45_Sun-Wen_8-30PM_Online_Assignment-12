import { Router } from "express";
import * as US from "./user.service.js";
import { authentication } from "../../common/middleware/authentication.js";
import { authorization } from "../../common/middleware/authorization.js";
import { RoleEnum } from "../../common/Enum/user.enum.js";
import { validation } from "../../common/middleware/validation.js";
import  { signInSchema, signUpSchema } from "./user.validation.js"
import { multer_local } from "../../common/middleware/multer.js";

const userRouter = Router();


userRouter.post("/signup",multer_local("products").single("img"),US.signUp);
userRouter.post("/signup/gmail", US.signUpWithGmail);
userRouter.post("/login",validation(signInSchema), US.logIn);

userRouter.get(
  "/profile",
  authentication,
  authorization([RoleEnum.Admin]),
  US.getProfile,
);

export default userRouter;
