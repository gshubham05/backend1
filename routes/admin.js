import express from "express";
import { create, update, delete1 } from "../controllers/admin.js";

let admin = express.Router();

admin.get("/create", create);
admin.get("/update", update);
admin.get("/delete", delete1);

export default admin;
