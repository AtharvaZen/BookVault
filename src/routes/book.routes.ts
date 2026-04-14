import { Router, Request , Response} from "express";
import { getBooks,addBooks, updateBooks, deleteBooks } from "../controller/book.controller";
import { verifyToken } from "../utils/middleware";

const bookRouter= Router();

bookRouter.get("/get-books",verifyToken, getBooks)
bookRouter.post("/add-books",verifyToken, addBooks)
bookRouter.put("/update-books/:id", updateBooks)
bookRouter.delete("/delete-books/:id", deleteBooks)
export default bookRouter;