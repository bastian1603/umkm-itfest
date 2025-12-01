import express from "express";
import * as product_controller from  "./product.controller.js";
import { is_producer } from "../../middleware/auth.middleware.js";

const product_router = express.Router();

product_router.get("/", product_controller.index);
product_router.post("/", is_producer, product_controller.create);
product_router.patch("/:id", is_producer, product_controller.update);
product_router.delete("/:id", is_producer, product_controller.destroy);

export default product_router;