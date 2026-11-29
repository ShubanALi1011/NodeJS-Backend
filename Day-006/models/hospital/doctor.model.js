import mongooose from "mongoose";

const doctorSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        salary: {
            type: Number,
            required: true
        },

        qualifications: {
            type: String,
            required: true
        },

        experience: {
            type: Number,
            required: true
        },

        worksInHospitals: [
            {
                type: mongooose.Schema.Types.ObjectId,
                ref: "Hospital"
            }
        ]
    }, 
    {timestamp: true}
)

export const Doctor = mongoose.model(
    "Doctor", 
    doctorSchema
);