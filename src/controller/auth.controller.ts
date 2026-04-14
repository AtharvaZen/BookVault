import { Request, Response } from 'express';
import { IResponse } from './book.controller';
import { IUser, User } from '../model/user.model';
import bcrypt from "bcrypt"
import jwt, { Secret } from "jsonwebtoken"

export const signUp = async(req: Request, res: Response) => {
  
    const { username, password, email, phone, name ,role} = req.body;

    try {

        if (!username || !password || !email || !phone || !name || !role) {
            return res.status(400).json({ success: false, message: "All fields are required" } as IResponse);
        }

        let user: IUser|null = null;

        user = await User.findOne({ email });

        if (user) {
            return res.status(400).json({ success: false, message: "User already exists", data:null } as IResponse);
        }



// Hash the password before saving to the database
        const securePassword = await bcrypt.hash(password, 10);
        if(!securePassword){
            return res.status(500).json({ success: false, message: "Error hashing password", data:null } as IResponse);
        }

        user = await User.create({
            username,
            password: securePassword,
            email,
            phone,
            name,
            role
        });

        return res.status(201).json({ success: true, message: "User created successfully", data: user } as IResponse);

        
    } catch (error:any) {
        res.status(500).json({ success: false, message: error.message } as IResponse);
    }
}


//login

export const login = async(req: Request, res: Response) => {

    const { email, username, password } = req.body; 


    try {
        

        if ((!email && !username) || !password)
        {
            return res.status(400).json({ success: false, message: "Email or username and password are required", data:null } as IResponse);
        }

        let user: IUser|null;

        user = await User.findOne({ $or: [ { email }, { username } ] });

        if (!user) {
            return res.status(400).json({ success: false, message: "Invalid email or username", data:null } as IResponse);
        }

        let isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(400).json({ success: false, message: "Invalid password", data:null } as IResponse);
        }

       const  payload = {
            id: user._id,
            
            role: user.role
        }

        const token = jwt.sign(payload, process.env.JWT_SECRET as Secret, { expiresIn: "1h" });

        res.status(200).cookie("token", token, { httpOnly: true })
        .json({ success: true, message: "Login successful", data: { token } } as IResponse);



        
    } catch (error:any) {
        res.status(500).json({ success: false, message: error.message } as IResponse);
    }

}


export const logout = async(req: Request, res: Response) => {
    // res.clearCookie("token" , " ").json({ success: true, message: "Logout successful" } as IResponse);

    return res.status(200).cookie("token", "", ).json({ success: true, message: "Logout successful" } as IResponse);
}