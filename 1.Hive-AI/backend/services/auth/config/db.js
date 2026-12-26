import mongoose from "mongoose"
import dns from "node:dns"

const connectDb=async ()=>{
    try {
        dns.setServers(["1.1.1.1", "8.8.8.8"])
        await mongoose.connect(process.env.MONGODB_URL, {
            serverSelectionTimeoutMS: 10000
        })
        console.log(" db connected successfully")
    }   catch (error) {
        console.log(`db error ${error}`)
    }
}

export default connectDb