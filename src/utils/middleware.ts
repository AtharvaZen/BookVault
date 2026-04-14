import { Request, Response, NextFunction} from "express";
import { IResponse } from "../controller/book.controller";
import jwt, { Secret } from "jsonwebtoken";

export const verifyToken = async(req: Request, res: Response, next: NextFunction) => {


    try {
        const cookie = req.headers.cookie;
        const token = cookie?.split("=")[1];

        console.log(token);

        if (!token) {
            return res.status(401).json({ message: "Unauthorized" } as IResponse);
        }

        const data =  jwt.verify(token, process.env.JWT_SECRET as Secret) as { id: string, role: string };
        req.id = data.id;
        req.role = data.role;
        next();

    } 
    
    
    catch (error:any) {
        res.status(500).json({ message: error.message });
    }
}