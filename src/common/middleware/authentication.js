
import * as db_service from "./../../DB/db.service.js";

import userModel from "../../DB/models(collection)/user.model.js";
import { VerifyToken } from "../utils/token.service.js";



export const authentication = async (req, res, next) => {
  const { authorization } = req.headers;
  if (!authorization) {
    throw new Error("authorization not exist");
  }
  const token = authorization.split(" ")[1];
  const decoded = VerifyToken({ token: token, secret_key: "1@1" });

  if (!decoded || !decoded?.id) {
    throw new Error(" invalide token");
  }
  const user = await db_service.findOne({
    model: userModel,
    filter: { _id: decoded.id },
   
  });
  if (!user){
    throw new Error("user not exist ",{cause:400})
  }
  req.user = user;
  next();
};
