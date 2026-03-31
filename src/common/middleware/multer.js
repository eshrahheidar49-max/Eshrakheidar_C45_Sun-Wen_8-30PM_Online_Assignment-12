import multer from "multer";
import fs from "node:fs";
export const multer_local = (custom_path) => {
  const full_path = `uploads/${custom_path}`;
  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      if (!fs.existsSync(full_path)) {
        fs.mkdirSync(full_path,{recursive:true});
      }
      cb(null, full_path);
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

      cb(null, uniqueSuffix + "_" + file.originalname);
    },
  });
  function fileFilter(req, file, cb) {
    if (file.mimetype.startsWith("image/")) {
        cb(null, true)
    }else{
        cb( new Error("invlaid file type"))
    }
  }
  const upload = multer({ storage ,fileFilter});//مش هيفرق الترتيب لان الاوبجكت مبيفرقش معاه الترتيب
  return upload;
};
//ممكن اخزن في الديسك منغير ما اديله الfilename او filename وساعتها هكون
