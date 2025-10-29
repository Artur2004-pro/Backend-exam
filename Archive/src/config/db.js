import mongoose from 'mongoose'
import { env } from './env.js'

export const connectDb = async () => {
    return mongoose.connect(env.MONGO_URL, {dbName: "exam"})
}

export const disconnectDb = async () => {
    return mongoose.disconnect().then(() => console.log("disconnected!"))
}