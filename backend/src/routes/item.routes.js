import { Router } from "express";
import {
    createItem,
    getAllItems,
    getItemById,
    getMyItems,
    toggleItemStatus,
    deleteItem,
} from "../controllers/item.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = Router();

// Public browse & authenticated creation
router
    .route("/")
    .get(getAllItems)
    .post(verifyJWT, upload.single("image"), createItem);

// Static secured route MUST come before "/:id"
router.route("/my-items").get(verifyJWT, getMyItems);

// Dynamic ":id" routes
router
    .route("/:id")
    .get(getItemById)
    .delete(verifyJWT, deleteItem);

router.route("/:id/status").patch(verifyJWT, toggleItemStatus);

export default router;