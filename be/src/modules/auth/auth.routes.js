import express from "express";
import * as auth_controller from "./auth.controller.js";
import { is_logged_in, is_producer } from "../../middleware/auth.middleware.js";

const auth_router = express.Router()

auth_router.post("/", auth_controller.login);
auth_router.post("/role", is_logged_in, auth_controller.get_role);

export default auth_router;