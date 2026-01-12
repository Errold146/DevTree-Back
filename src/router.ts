import { Router } from "express";
import { body } from "express-validator";

import { authenticate } from "./middleware/auth";
import { handleInputErrors } from "./middleware/validation";
import { 
    createAccount, getUser, getUserByHandle, loginUser, searchByHandle, updateProfile, uploadImage 
} from "./handlers";

const router = Router()

/** Auth and Register  */
router.post("/auth/register", 
    body('handle').notEmpty().withMessage("El handle del usuario es requerido."),
    body('name').notEmpty().withMessage("El nombre del usuario es requerido."),
    body('email').isEmail().withMessage("Email inválido."),
    body('password').isLength({min: 8}).withMessage("El password mínimo es de 8 caracteres."),
    handleInputErrors,
    createAccount
)

router.post("/auth/login", 
    body('email').isEmail().withMessage("Email inválido."),
    body('password').notEmpty().withMessage("El password es requerido."),
    handleInputErrors,
    loginUser
)

router.get("/user", 
    authenticate,
    getUser
)

router.patch("/user",
    body('handle').notEmpty().withMessage("El handle del usuario es requerido."),
    handleInputErrors,
    authenticate,
    updateProfile
)

router.post('/user/image', 
    authenticate,
    uploadImage
)

router.get("/:handle", getUserByHandle)

router.post("/search", 
    body('handle').notEmpty().withMessage("El handle es requerido."),
    handleInputErrors,
    searchByHandle
)

export default router