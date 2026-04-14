import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connect } from 'node:http2';
import connectDB from './utils/db';
import bookRouter from './routes/book.routes';
import routes from './routes/index.routes';

dotenv.config();
const app = express();
connectDB();
app.use(cors({
    origin: '*',
}));
app.use(express.json());

//app.use("api",bookRouter)

app.use("/api", routes);



const PORT = process.env.PORT || 4000;

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})
