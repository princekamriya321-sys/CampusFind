import mongoose, { Schema } from "mongoose";

const itemSchema = new Schema({
    title:{
        type: String,
        required: true,
        trim: true
    },
    description:{
        type: String,
        required: true,
        trim: true
    },
    type:{
        type: String,
        enum: ["lost","found"],
        required: true
    },
    category:{
        type: String,
        enum: [
    "Electronics",
    "ID Cards & Documents",
    "Keys & Wallets",
    "Books & Notes",
    "Accessories",
    "Other",
  ],
            required: true,
    },
     location:{
        type:String,
        required: true,
        trim: true
     },
     image: {
            type: String, // Cloudinary URL
            required: true,
        },
        status: {
            type: String,
            enum: ["open", "resolved"],
            default: "open",
        },
        owner: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
},{timestamps: true});

export const Item = mongoose.model("Item", itemSchema);