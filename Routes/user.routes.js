import { Router } from "express";
const userRouter = Router();

import login from "../Controllers/Auth/login.js";
import Signin from "../Controllers/Auth/Signin.js";

userRouter.post('/login', login);
userRouter.post('/signin', Signin);


export default userRouter;
