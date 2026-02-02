import logger from "../utils/logger.js";

export default (error, req, res, next) => {
  if (error.status && error.status < 500) {
    return res.status(error.status).json({
      status: error.status,
      message: error.message,
      name: error.name,
    });
  }


  const logMessage = `${req.method}---${req.url}---${error.stack}`;

  logger.error(logMessage);

  return res.status(500).json({
    status: 500,
    message: "InternalServerError",
  });
};
