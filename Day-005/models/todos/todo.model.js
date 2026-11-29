import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
    {
        content: {
            type: String,
            required: true
        },
        complete: {
            type: Boolean,
            default: false
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        },
        subTodos: [
            {
                type: moongoose.Schema.Type.ObjectId,
                ref: "subTodo"
            }
        ] // Array of Sub-todos
    }, 
    {timestamps: true}
);

export const todTodoo = mongoose.model("Todo", todoSchema);