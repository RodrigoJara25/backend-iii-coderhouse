import mongoose from "mongoose";

const collection = 'Pets'; 

const schema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    specie: {
        type: String,
        required: true
    },
    birthDate: {
        type: Date
    },
    adopted: {
        type: Boolean,
        default: false 
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users'
    }
});

const petModel = mongoose.model(collection, schema);

export default petModel;