import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()


export function connectDb() {
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log('connected to db')
    })
    .catch((e)=>{
        console.log('mongodb connection error',e)
    })
}
