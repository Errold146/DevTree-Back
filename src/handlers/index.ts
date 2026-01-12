import slug from "slug";
import { v4 as uuid } from "uuid";
import formidable from "formidable";
import { Request, Response } from "express";

import User from "../models/User";
import { generateJWT } from "../utils/jwt";
import cloudinary from "../config/cloudinaty";
import { checkPassword, hashPassword } from "../utils/auth";

export const createAccount = async (req: Request, res: Response) => {

    const { email, password } = req.body
    
    // Comprobar si el usuario existe
    const userExists = await User.findOne({ email })
    if ( userExists ) {
        const error = new Error("Ese email ya está registrado.")
        return res.status(409).json({error: error.message})
    }

    // Comprobar si el handle está disponible
    const handle = slug(req.body.handle, '_')
    const handleExists = await User.findOne({ handle })
    if ( handleExists ) {
        const error = new Error("El Handle ya está registrado.")
        return res.status(409).json({error: error.message})
    }

    // Pasar los datos a la instacia de User
    const user = new User(req.body)
    user.password = await hashPassword(password)
    user.handle = handle

    // Crear el usuario en la base de datos
    await user.save()

    res.status(201).send("Usuario creado correctamente.")
}

export const loginUser = async (req: Request, res: Response) => {
    
    const { email, password } = req.body
    
    // Revisar si el usuario está registrado
    const user = await User.findOne({ email })
    if ( !user ) {
        const error = new Error("Usuario no registrado.")
        return res.status(404).json({error: error.message})
    }

    // Revisar que el password sea correcto
    const passCorrect = await checkPassword(password, user.password)
    if ( !passCorrect ) {
        const error = new Error("Password incorrecto.")
        return res.status(401).json({error: error.message})
    }

    const token = generateJWT({id: user.id})

    res.send(token)
}

export const getUser = async (req: Request, res: Response) => {
    res.json(req.user)
}

export const updateProfile = async (req: Request, res: Response) => {
    try {
        const { description, links } = req.body

        // Comprobar si el handle está disponible
        const handle = slug(req.body.handle, '_')
        const handleExists = await User.findOne({ handle })
        if ( handleExists && handleExists.email !== req.user.email ) {
            const error = new Error("El Handle ya está registrado.")
            return res.status(409).json({error: error.message})
        }

        req.user.description = description
        req.user.handle = handle
        req.user.links = links
        await req.user.save()

        res.send("Perfil actualizado correctamente")

    } catch (err) {
        const error = new Error("Lo sentimos, hubo un error")
        return res.status(500).json({ error: error.message })
    }
}

export const uploadImage = async (req: Request, res: Response) => {

    const form = formidable({multiples: false})
    
    try {
        form.parse(req, (error, fields, files) => {
            cloudinary.uploader.upload(files.file[0].filepath, {
                public_id: uuid()
            }, async function(error, result) {
                if(error) {
                    const error = new Error("Lo sentimos, hubo un error al subir la imagen")
                    return res.status(500).json({ error: error.message })
                }
                if(result) {
                    // Eliminar la imagen anterior si existe
                    if(req.user.image) {
                        const imageName = req.user.image.split('/').pop()?.split('.')[0]
                        if(imageName) {
                            await cloudinary.uploader.destroy(imageName)
                        }
                    }
                    
                    req.user.image = result.secure_url
                    await req.user.save()
                    res.json({image: result.secure_url})
                }
            })
        })
        
    } catch (err) {
        const error = new Error("Lo sentimos, hubo un error")
        return res.status(500).json({ error: error.message })
    }
}

export const getUserByHandle = async (req: Request, res: Response) => {
    try {
        const { handle } = req.params
        
        const user = await User.findOne({ handle }).select('-_id -__v -password -email')
        if ( !user ) {
            const error = new Error("El usuario no existe.")
            return res.status(404).json({ error: error.message })
        }

        res.json(user)
        
    } catch (err) {
        const error = new Error("Lo sentimos, hubo un error")
        return res.status(500).json({ error: error.message })
    }
}

export const searchByHandle = async (req: Request, res: Response) => {
    try {
        const { handle } = req.body
        
        const userExists = await User.findOne({ handle })
        if ( userExists ) {
            const error = new Error(`Lo sentimos, el handle: ${handle} no está disponible.`)
            return res.status(409).json({ error: error.message })
        }

        res.send(`El handle: ${handle} está disponible.`)

    } catch (err) {
        const error = new Error("Lo sentimos, hubo un error")
        return res.status(500).json({ error: error.message })
    }
}