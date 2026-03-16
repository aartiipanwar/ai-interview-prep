const {Router} = require("express");
const authController = require("../controllers/auth.controller");
const { authUser } = require("../middlewares/auth.middleware.js");
    
const authRouter = Router();

console.log(require("../controllers/auth.controller"))
const authMiddlewareObj = require("../middlewares/auth.middleware.js");
console.log("FULL MIDDLEWARE OBJECT:", authMiddlewareObj);
console.log("authUser exists?", 'authUser' in authMiddlewareObj);
console.log("authUser function?", typeof authMiddlewareObj.authUser);

/** 
 * @route POSt /api/auth/register
 * @description Register a new user
 * @access Public
**/
authRouter.post("/register", authController.registerUserController)

/**
 * @route Post /api/auth/login
 * @description login user with email and password
 * @access Public
 */
authRouter.post("/login", authController.loginUserController)

/**
 * @route GET /api/auth/logout
 * @description clear token from user cokkie and add token in blacklist
 * @access public
 */
authRouter.get("/logout", authController.logoutUserController)

/**
 * @route GET /api/auth/get-me
 * @description get the current logged in user details
 * @access private
 */
authRouter.get("/get-me", authUser, authController.getMeController);




module.exports= authRouter;