import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    senderId: {
        type: String,
        reqired:true
    }, //clerk user ID
    receiverId: {
        type:String,
        required: true
    }, 
    content: {
        type:String,
        required: true
    },
}, { timestamps: true});

export const Message = mongoose.model("Message",messageSchema);