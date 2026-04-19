import "dotenv/config";
import AppError from "../../../utils/AppError.js";
import logger from "../../../utils/logger.js";

const userController = {
  async hello(req, res ,next ) {
    const user = null; // imagine DB result
    if (!user) {
      logger.error("User not found");
        // return next(new AppError("User not found", 404));
    }
    logger.info("User found");
    res.json({
        status: 'success',
        data: user
    });
  },
};

export default userController;
