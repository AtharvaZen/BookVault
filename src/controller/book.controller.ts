import { Request, Response } from "express";
import {Book} from "../model/book.model";
import { ROLES } from "../utils/roles";

export interface IResponse{
    success: boolean;
    message: string;
    data?: any;
}



export const getBooks = async(req: Request, res: Response) => {



    try {

        const books = await Book.find();

        if (!books) {
            return res.status(404).json({ success: false, message: "No books found" } as IResponse);
        }


        res.status(200).json({ success: true, message: "Books found", data: books } as IResponse);

    } catch (error) {
        res.status(500).json({ success: false, message: "Internal server error" } as IResponse);
    }
}


export const addBooks= async (req:Request, res:Response) => {

    // if(req.role !== ROLES.creator  && req.role !== ROLES.admin) {
    //     return res.status(401).json({ success: false, message: "Unauthorized" } as IResponse);
    // }

    if(![ROLES.creator, ROLES.admin].includes(req.role as string)) {
        return res.status(401).json({ success: false, message: "Unauthorized" } as IResponse);
    }

    const {name , author , publishedYear,description} = req.body;

    try{
        const book = await Book.create({
            name,
            description,
            author,
            publishedYear
        })


        return res.status(201).json({success: true , message: " book added successfully", data: book} as IResponse)
    }

    catch(error:any){
        return res.status(500).json({success: false , message: error.message} as IResponse)
    }
    
}

export const updateBooks = async (req:Request, res:Response) => {

     if(req.role !== ROLES.admin) {
        return res.status(401).json({ success: false, message: "Unauthorized" } as IResponse);
    }

    const { id } = req.params;

    const {name ,author , publishedYear,description} = req.body;

    try {

        const book =await Book.findByIdAndUpdate(id, { name, author, publishedYear, description }, { new: true });
        if (!book) {
            return res.status(404).json({ success: false, message: "Book not found" } as IResponse);
        }

        return res.status(200).json({ success: true, message: "Book updated successfully", data: book } as IResponse);
        
    } catch (error:any) {
        return res.status(500).json({ success: false, message: error.message } as IResponse); 
    }

}

export const deleteBooks = async(req:Request , res: Response)=>{
    const {id} = req.params;

    try {

        const book =await Book.findByIdAndDelete(id);
        if (!book) {
            return res.status(404).json({ success: false, message: "Book not found" } as IResponse);
        }
        return res.status(200).json({ success: true, message: "Book deleted successfully" } as IResponse);
        
    } catch (error) {
        return res.status(500).json({ success: false, message: "Internal server error" } as IResponse);
    }
}
