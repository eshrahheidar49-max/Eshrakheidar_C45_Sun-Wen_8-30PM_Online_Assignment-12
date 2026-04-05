import dotenv from "dotenv";

//dotenv.config({path :"./config/.env.development"})
//dotenv.config({path :"./config/.env.production"})
const env=process.env.NODE_ENV||"development";

// نقرأ الملف المناسب
dotenv.config({ path:`./config/.env.${env}` })
//console.log(process.env.NODE_ENV);
export const PORT = process.env.PORT ??5000;
export const DB_URI = process.env.DB_URI
export const SALT_ROUNDS =Number (process.env.SALT_ROUNDS)
export const ACCESS_SECRETE_KEY = process.env.ACCESS_SECRETE_KEY
export const REFRESH_SECRETE_KEY = process.env.REFRESH_SECRETE_KEY