import { Router } from "express";
import { createField, getFields } from "./field.controller.js";
import { uploadFieldImage } from "../../middlewares/fole-uploader.js";
import { cleanUploaderFlieOnFinish } from "../../middlewares/delete-file-on-error.js";
import { validateCreateField } from "../../middlewares/validateCreateField.js";
const router = Router();

router.post(
    '/create',
    uploadFieldImage.single('image'),
    cleanUploaderFlieOnFinish,
    validateCreateField,
    createField
)

router.get('/get', getFields);


export default router;