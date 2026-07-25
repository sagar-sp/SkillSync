import mongoose from "mongoose";

const skillsSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    // category: {
    //     type: String,
    //     required: true,
    // },
    level: {
        type: String,
        enum: ["beginner", "intermediate", "advanced"],
        required: true,
    }, 
},{ timestamps: true });

export default mongoose.model("Skills", skillsSchema);