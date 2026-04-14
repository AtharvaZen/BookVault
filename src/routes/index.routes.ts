import  { Router } from "express";
import bookRouter from "./book.routes";
import authRouter from "./auth.route";

const routes = Router();

routes.use("/books", bookRouter);
routes.use("/auth", authRouter);

export default routes;