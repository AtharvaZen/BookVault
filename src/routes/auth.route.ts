import router from  "express";
import { signUp , login , logout} from "../controller/auth.controller";

const authRouter = router();

authRouter.post("/signup", signUp);
authRouter.post("/login", login);
authRouter.get("/logout", logout);



export default authRouter