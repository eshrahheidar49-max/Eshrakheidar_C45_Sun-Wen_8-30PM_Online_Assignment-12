import express from "express";
import chechConnectionDb from "./DB/connectionDB.js";
import userRouter from "./DB/modules/user.controller.js";
import cors from "cors";
import { PORT  } from "../config/config.service.js";

const app = express();

const bootstrap = () => {
  app.use(cors());
  app.use("/uploads", express.static("uploads")); // ✅ ضيفه هنا

  app.use(express.json()); // handle coming data in buffer formate

  app.get("/", (req, res, next) => {
    res.status(200).json({ message: "Welcome on my App.....❤" });
  });
  chechConnectionDb();
  app.use("/users", userRouter);

  app.use("{/*dumy}", (req, res, next) => {
    next(
      new Error("URL " + req.originalUrl + " is not found....😢 ", {
        cause: {status:404},
      }),
    );
    // res
    //   .status(404)
    //   .json({ message: "URL " + req.originalUrl + " is not found....😢 " });
  });
  //Error Handling
//   app.use((err,req,res,next)=>{
//     console.log(err.stack);
//     res.status(err.cause || 500).json({message:err.message
//     ,stack :err.stack, error :err
//       });
// });
app.use((err, req, res, next) => {
  console.log("ERROR 👉", err.message);
  return res.status(err.cause?.status || 400).json({
    message: err.message, // ✅ بس الـ message
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
});
//  app.use((error, req, res, next) => {
//   const status = error.cause?.status ?? 500;

//   return res.status(status).json({
//     error_message:
//       status === 588
//         ? "something went wrong"
//         : error.message ?? "something went wrong",
//     stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
//   });
// });

  app.listen(PORT, () => {
    console.log("Saraha app works on port " + PORT);
  });
};
export default bootstrap;
