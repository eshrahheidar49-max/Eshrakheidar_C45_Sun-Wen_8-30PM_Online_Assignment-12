import multer from "multer";
import fs from "node:fs";

//دي هستخدمها لو احنا شغالين local
// export const multer_local = (custom_path) => {
//   const folder = `uploads/${custom_path}`;
//   if (!fs.existsSync(folder)) {
//     fs.mkdirSync(folder, { recursive: true });
//   }

//   const storage = multer.diskStorage({
//     destination: function (req, file, cb) {

//       cb(null, folder);
//     },
//     filename: function (req, file, cb) {
//       const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

//       cb(null, uniqueSuffix + "_" + file.originalname);
//     },
//   });
//   function fileFilter(req, file, cb) {
//     if (
//       file.mimetype.startsWith("image/") ||
//       file.originalname.match(/\.(jpg|jpeg|png|jfif|webp)$/i)
//     ) {
//       cb(null, true);
//     } else {
//       cb(null,false);
//     }
//   }

//   const upload = multer({ storage, fileFilter }); //مش هيفرق الترتيب لان الاوبجكت مبيفرقش معاه الترتيب
//   return upload;
// };

//دي هستخدمها لما نشتغل علي cloudinary
export const multer_host = () => {
 
  const storage = multer.diskStorage({});
  function fileFilter(req, file, cb) {
    if (
      file.mimetype.startsWith("image/") ||
      file.originalname.match(/\.(jpg|jpeg|png|jfif|webp)$/i)
    ) {
      cb(null, true);
    } else {
      cb(null,false);
    }
  }

  const upload = multer({ storage, fileFilter }); //مش هيفرق الترتيب لان الاوبجكت مبيفرقش معاه الترتيب
  return upload;
};










// export const multer_host = () => {
//   //دا لو عايزة اسمح انه يرفع كل حاجة
//   const storage = multer.diskStorage({});
//   function fileFilter(req, file, cb) {
//     if (
//       file.mimetype.startsWith("image/") || // صور
//       file.mimetype.startsWith("video/") || // فيديو
//       file.mimetype === "application/pdf" || // PDF
//       file.mimetype ===
//         "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" || // xlsx //excel
//       file.mimetype === "application/vnd.ms-excel" || // xls
//       file.mimetype ===
//         "application/vnd.openxmlformats-officedocument.wordprocessingml.document" || // docx //word
//       file.mimetype === "application/msword" // doc
//     ) {
//       cb(null, true);
//     } else {
//       cb(null, false);
//     }
//   }

//   const upload = multer({ storage, fileFilter }); //مش هيفرق الترتيب لان الاوبجكت مبيفرقش معاه الترتيب
//   return upload;
// };

//لو عايزة اسمح برفع حاجة معينة بس
// export const multer_host = (allowedTypes = ["image"]) => {

//   const storage = multer.diskStorage(); // في الـ RAM مؤقتاً

//   const mimetypes = {
//     image: (file) => file.mimetype.startsWith("image/"),
//     video: (file) => file.mimetype.startsWith("video/"),
//     pdf:   (file) => file.mimetype === "application/pdf",
//     xlsx:  (file) => file.mimetype === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
//     word:  (file) => file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
//   };

//   function fileFilter(req, file, cb) {
//     const isAllowed = allowedTypes.some(type => mimetypes[type]?.(file));
//     cb(null, isAllowed);
//   }

//   return multer({ storage, fileFilter });
// };

//وبعمل كدا في الcontroller
// بس صور
// multer_host("products", ["image"]).single("image")

// // صور و PDF
// multer_host("products", ["image", "pdf"]).single("file")

// // صور و فيديو و PDF
// multer_host("products", ["image", "video", "pdf"]).array("files", 5)

// // كل حاجة
// multer_host("products", ["image", "video", "pdf", "xlsx", "word"]).single("file")
