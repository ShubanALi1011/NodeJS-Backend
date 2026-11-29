import mongooose from "mongoose";

const hospitalSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        address: {
            type: String,
            required: true
        }, 

        city: {
            type: String,
            required: true
        },

        pincode: {
            type: String,
            required: true
        },

        speciality: [
            {
                type: String
            }
        ]
    }, 
    {timestamp: true}
)

export const Hospital = mongoose.model(
    "Hospital", 
    hospitalSchema
);