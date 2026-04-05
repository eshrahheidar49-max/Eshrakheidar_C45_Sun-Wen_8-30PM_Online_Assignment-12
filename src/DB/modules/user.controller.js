import { Router } from "express";
import * as US from "./user.service.js";
import { authentication } from "../../common/middleware/authentication.js";
import { authorization } from "../../common/middleware/authorization.js";
import { RoleEnum } from "../../common/Enum/user.enum.js";
import { validation } from "../../common/middleware/validation.js";
import {
  shareProfileSchema,
  signInSchema,
  signUpSchema,
  updatePasswordSchema,
  updateProfileSchema,
} from "./user.validation.js";
import { multer_host } from "../../common/middleware/multer.js";

const userRouter = Router();

userRouter.post(
  "/signup",
  multer_host().single("profilePicture"),
  validation(signUpSchema),

  US.signUp,
);

userRouter.post("/signup/gmail", US.signUpWithGmail);
userRouter.post("/login", validation(signInSchema), US.logIn);
userRouter.get("/refresh-token", US.refreshToken);
userRouter.get(
  "/profile",
  authentication,
  authorization([RoleEnum.Admin]),
  US.getProfile,
);
userRouter.get(
  "/share-Profile/:id",
  validation(shareProfileSchema),
  US.shareProfile,
);
userRouter.patch(
  "/update-Profile/",
  authentication,
  validation(updateProfileSchema),
  US.updateProfile,
);
userRouter.patch(
  "/update-password/",
  authentication,
  validation(updatePasswordSchema),
  US.updatePassword,
);

userRouter.patch(
  "/profile/picture",
  authentication,
 multer_host(). single("profilePicture"),
  US.uploadProfilePicture,
);

userRouter.delete("/profile/picture", authentication, US.removeProfilePicture);

userRouter.patch(
  "/cover",
  authentication,
  multer_host().array("coverpicture", 2),
  US.countVist,
);

export default userRouter;
