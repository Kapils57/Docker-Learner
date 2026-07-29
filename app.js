import express from 'express';
const app = express();
import ErrorHandler from "./middleware/ErrorHandler.js";
import cors from 'cors';
import cookieParser from 'cookie-parser';




app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
    
    
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))

import userRouter from './Routes/user.routes.js';
app.use('/api/users', userRouter);

app.use(ErrorHandler)

app.get('/', (req, res) => {
    res.send('Hello World!');
});




export default app;