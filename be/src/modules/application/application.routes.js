import express, { application } from "express";
import * as application_controller from "./application.controller.js";
import * as auth_middleware from "../../middleware/auth.middleware.js";

const application_router = express.Router();

application_router.get("/", auth_middleware.is_logged_in, application_controller.index);
application_router.post("/", auth_middleware.is_logged_in, application_controller.create);
// application_router.get("/:id", application_controller.update);
application_router.get("/:id", auth_middleware.is_logged_in, application_controller.show);

application_router.post("/:id/acc", auth_middleware.is_logged_in, application_controller.acc);
application_router.post("/:id/rej", auth_middleware.is_logged_in, application_controller.rej);


export default application_router;