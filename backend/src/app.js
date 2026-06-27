import express from 'express'
import cors from 'cors'
import { connectDb } from './db/db.js'
import authRouter from './routes/auth.routes.js'
import foodPartnerRouter from './routes/food-partner.routes.js'
import foodRouter from './routes/food.routes.js'
import cookieParser from 'cookie-parser'
const app = express()

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", authRouter)
app.use('/api/food', foodRouter);
app.use('/api/food-partner', foodPartnerRouter);

connectDb()

app.get("/", (req, res) => {
    res.json('hello')
})

export default app