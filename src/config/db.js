// import { config } from "./env";
// import MongoClient from "mongodb";
// export const connectToDatabase = async () => {
//     try {
//         const client = await MongoClient.connect(config.HOST,{
//             useNewUrlParser: true,
//             useUnifiedTopology: true,
//         })
//         console.log("Connected TO Mongo");
//         return client.db(config.DB_NAME);
        
//     } catch (error) {
//             console.log("Error", {error});
//             throw error;
//     }
// }

import mongoose from "mongoose";
import { config } from "./env.js";

export const connectToDatabase = async () => {
    try {
        await mongoose.connect(config.HOST);
        console.log("Connected TO Mongo");
    } catch (error) {
            console.log("Error", {error});
            throw error;
    }
}
