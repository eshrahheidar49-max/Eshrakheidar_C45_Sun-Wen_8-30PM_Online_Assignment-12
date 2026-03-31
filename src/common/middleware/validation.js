export const validation = (schema) => {
  return async (req, res, next) => {
    let errorResult = [];
    for (const key of Object.keys(schema)) {
      const { error ,value } = schema[key].validate(req[key], { abortEarly: false });
      console.log(value);
      
      if (error) {
        error.details.forEach((element) => {
          errorResult.push({
            //الشكل دا بس للتنظيم
            key,
            path: element.path,
            message: element.message,
          });
        });
      }
    }
    if (errorResult.length > 0) {
      return res
        .status(400)
        .json({ message: "validation Error", error: errorResult });
    }
    next();
  };
};
