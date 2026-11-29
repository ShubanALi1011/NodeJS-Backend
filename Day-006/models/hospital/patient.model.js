import mongooose from "mongoose";

const patientSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
        diagnosedWith: {
            type: String,
            required: true
        },
        age: {
            type: Number,
            required: true
        },

        bloodGroup: {
            type: String,
            required: true
        },

        gender: {
            type: String,
            enum: ['Male', 'Female', 'Other'],
            required: true
        },

        admittedIn: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Hospital"
        }
    }, 
    {timestamp: true}
)

export const Pateint = mongoose.model(
    "Pateint", 
    patientSchema
);