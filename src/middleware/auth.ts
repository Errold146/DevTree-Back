import jwt from 'jsonwebtoken';
import type { Request, Response, NextFunction } from "express";

import User, { IUser } from "../models/User";

declare global {
    namespace Express {
        interface Request {
            user?: IUser
        }
    }
}

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
    // Revisar que haya un Bearer token...
    const bearer = req.headers.authorization
    if ( !bearer ) {
        const error = new Error("Acceso Denegado.")
        return res.status(401).json({error: error.message})
    }

    // Separar el token de la palabra Bearer
    const [, token] = bearer.split(' ')
    if ( !token ) {
        const error = new Error("Acceso Denegado.")
        return res.status(401).json({error: error.message})
    }

    try {
        const result = jwt.verify(token, process.env.JWT_SECRET)
        if ( typeof result === "object" && result.id ) {
            const user = await User.findById(result.id).select('-password -__v')
            if ( !user ) {
                const error = new Error("El usuario no existe.")
                return res.status(404).json({error: error.message})
            }

            req.user = user
            next()
        }

    } catch (error) {
        res.status(500).json({error: "Token inválido."})
    }
}