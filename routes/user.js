import express from "express";
import { home, products } from "../controllers/user.js";
let userRouter = express.Router();
userRouter.get("/",home );
userRouter.get("/products",products );

export default userRouter;
