import userModel from "../models(collection)/user.model.js";
import * as db_service from "../../DB/db.service.js";
import { providerEnum } from "../../common/Enum/user.enum.js";
import { responseSuccess } from "../../common/utils/response.success.js";
import { encrypt } from "../../common/utils/security/Encrypt.security.js";
import { v4 as uuidv4 } from "uuid";
import { OAuth2Client } from "google-auth-library";
import {
  GenerateToken,
  VerifyToken,
} from "../../common/utils/token.service.js";
import {
  hashPassword,
  comparePassword,
} from "../../common/utils/security/hash.security.js"; // ✅ import comparePassword من hash.security
import {
  ACCESS_SECRETE_KEY,
  REFRESH_SECRETE_KEY,
  SALT_ROUNDS,
} from "../../../config/config.service.js";
import cloudinary from "../../../config/cloudinary.js";

export const signUp = async (req, res, next) => {
  try {
    const { userName, email, password, gender, phone } = req.body;

    const existUser = await db_service.findOne({
      model: userModel,
      filter: { email },
    });

    if (existUser)
      return next(new Error("email already exist", { cause: 409 }));

    if (!password)
      return next(new Error("Password is required", { cause: 400 }));

    const profilePicture = await cloudinary.uploader.upload(req.file.path, {
      folder: "saraha/users",
    });

    const user = await db_service.create({
      model: userModel,
      data: {
        userName,
        email,
        password: hashPassword({
          plain_text: password,
          saltRounds: SALT_ROUNDS,
        }),
        gender,
        phone: phone ? encrypt(phone) : null,
        profilePicture: {
          secure_url: profilePicture.secure_url,
          public_id: profilePicture.public_id,
        },
      },
    });

    responseSuccess({
      res,
      status: 201,
      message: "Success SignUp",
      data: user,
    });
  } catch (err) {
    console.log("❌ SIGNUP ERROR:", err);
    next(err);
  }
};

export const signUpWithGmail = async (req, res, next) => {
  try {
    const { idToken } = req.body;
    const client = new OAuth2Client();

    const ticket = await client.verifyIdToken({
      idToken,
      audience:
        "906908698604-spulv6urv60qdg08if275djs0ghnafhv.apps.googleusercontent.com",
    });

    const payload = ticket.getPayload();
    const { email, email_verified, name, picture } = payload;

    let user = await db_service.findOne({
      model: userModel,
      filter: { email },
    });

    // ✅ لو موجود بالـ system مش هيقدر يدخل بـ google
    if (user && user.provider === providerEnum.system) {
      return next(
        new Error("You signed up with system, please login normally", {
          cause: 400,
        }),
      );
    }

    // ✅ لو مش موجود نعمله signUp
    if (!user) {
      user = await db_service.create({
        model: userModel,
        data: {
          email,
          confirmed: email_verified,
          userName: name,
          profilePicture: picture,
          provider: providerEnum.google,
        },
      });
    }

    const access_token = GenerateToken({
      payload: { id: user._id, email: user.email },
      secret_key: ACCESS_SECRETE_KEY,
      options: { expiresIn: 60 * 60 },
    });

    responseSuccess({ res, data: { access_token } });
  } catch (err) {
    console.log("❌ GOOGLE LOGIN ERROR:", err);
    next(err);
  }
};

export const logIn = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await db_service.findOne({
      model: userModel,
      filter: { email, provider: providerEnum.system },
      select: "+password", // ✅ جيب الـ password
    });

    if (!user) return next(new Error("Invalid credentials", { cause: 404 }));

    // ✅ استخدام comparePassword من hash.security بدل bcrypt مباشرة
    const match = comparePassword({
      plain_text: password,
      cipher_text: user.password,
    });

    if (!match) return next(new Error("Wrong password", { cause: 400 }));

    const access_token = GenerateToken({
      payload: { id: user._id, email: user.email },
      secret_key: ACCESS_SECRETE_KEY,
      options: { expiresIn: 60 * 60 },
    });

    const refresh_token = GenerateToken({
      payload: { id: user._id, email: user.email },
      secret_key: REFRESH_SECRETE_KEY,
      options: { expiresIn: "1y" },
    });

    responseSuccess({ res, data: { access_token, refresh_token } });
  } catch (err) {
    console.log("❌ LOGIN ERROR:", err);
    next(err);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    responseSuccess({ res, data: req.user });
  } catch (err) {
    next(err);
  }
};

export const refreshToken = async (req, res, next) => {
  try {
    const { authorization } = req.headers;

    if (!authorization) {
      return next(new Error("Authorization not exist", { cause: 401 }));
    }

    // ✅ split(" ") بترجع array - بناخد العنصر [1] مش [1][0]
    const [prefix, token] = authorization.split(" ");

    if (prefix.toLowerCase() !== "bearer") {
      return next(new Error("Invalid token prefix", { cause: 401 }));
    }

    const decoded = VerifyToken({
      token,
      secret_key: REFRESH_SECRETE_KEY,
    });

    if (!decoded?.id) {
      return next(new Error("Invalid token", { cause: 401 }));
    }

    const user = await db_service.findOne({
      model: userModel,
      filter: { _id: decoded.id },
    });

    if (!user) {
      return next(new Error("User not exist", { cause: 404 }));
    }

    const access_token = GenerateToken({
      payload: { id: user._id, email: user.email },
      secret_key: ACCESS_SECRETE_KEY,
      options: { expiresIn: 60 * 60 },
    });

    responseSuccess({ res, data: { access_token } });
  } catch (err) {
    console.log("❌ REFRESH TOKEN ERROR:", err);
    next(err);
  }
};

export const shareProfile = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await db_service.findOne({
      model: userModel,
      filter: { _id: id },
      select: "profilePicture userName",
    });

    if (!user) return next(new Error("User not exist", { cause: 404 }));

    responseSuccess({ res, data: user });
  } catch (err) {
    next(err);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    let { firstName, lastName, gender, phone } = req.body; // ✅ firstName و lastName بدل userName

    if (phone) {
      phone = encrypt(phone);
    }

    const user = await db_service.findOneAndUpdate({
      model: userModel,
      filter: { _id: req.user._id },
      updates: { firstName, lastName, gender, phone }, // ✅ updates مش update
    });

    if (!user) return next(new Error("User not exist", { cause: 404 }));

    responseSuccess({ res, data: user });
  } catch (err) {
    next(err);
  }
};
export const updatePassword = async (req, res, next) => {
  try {
    let { oldPassword, newPassword, cpassword } = req.body;

    //  1. تأكدي إن الـ newPassword والـ cpassword متطابقين
    if (newPassword !== cpassword)
      return next(new Error("Passwords do not match", { cause: 400 }));

    //  2. جيبي الـ user مع الـ password عشان تقدري تقارني
    const user = await db_service.findOne({
      model: userModel,
      filter: { _id: req.user._id },
      select: "+password",
    });

    if (!user) return next(new Error("User not found", { cause: 404 }));

    //  3. قارني الـ oldPassword بالـ password المحفوظ
    const match = comparePassword({
      plain_text: oldPassword,
      cipher_text: user.password,
    });

    if (!match) return next(new Error("Invalid old password", { cause: 400 }));

    //  4. عملي هاش للـ newPassword واحفظيه
    const updatedUser = await db_service.findOneAndUpdate({
      model: userModel,
      filter: { _id: req.user._id },
      updates: {
        password: hashPassword({ plain_text: newPassword, saltRounds: SALT_ROUNDS }),
      },
    });

    responseSuccess({ res, data: updatedUser });
  } catch (err) {
    next(err);
  }
};

export const uploadProfilePicture = async (req, res, next) => {
  try {
    const newProfilePicture = await cloudinary.uploader.upload(req.file.path, {
      folder: "saraha/users",
    });

    const oldPicture = req.user.profilePicture;

    const updatedUser = await db_service.findOneAndUpdate({
      model: userModel,
      filter: { _id: req.user._id },
      updates: {
        profilePicture: {
          secure_url: newProfilePicture.secure_url,
          public_id: newProfilePicture.public_id,
        },
        $push: {
          coverpicture: {
            secure_url: oldPicture.secure_url,
            public_id: oldPicture.public_id,
          },
        },
      },
    });

    responseSuccess({ res, data: updatedUser });
  } catch (err) {
    next(err);
  }
};

export const removeProfilePicture = async (req, res, next) => {
  try {
    const { public_id } = req.user.profilePicture;

    if (!public_id)
      return next(new Error("No profile picture to delete", { cause: 404 }));

    await cloudinary.uploader.destroy(public_id);

    const updatedUser = await db_service.findOneAndUpdate({
      model: userModel,
      filter: { _id: req.user._id },
      updates: {
        profilePicture: {
          secure_url: null,
          public_id: null,
        },
      },
    });

    responseSuccess({ res, message: "Profile picture deleted", data: updatedUser });
  } catch (err) {
    next(err);
  }
};

export const countVist = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await db_service.findOneAndUpdate({
      model: userModel,
      filter: { _id: id },
      updates: { $inc: { visitCount: 1 } },
    });

    if (!user) return next(new Error("User not exist", { cause: 404 }));

    const data =
      req.user?.role === "admin"
        ? user
        : { ...user._doc, visitCount: undefined };

    responseSuccess({ res, data });
  } catch (err) {
    next(err);
  }
};