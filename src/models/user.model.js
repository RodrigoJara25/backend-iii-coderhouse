import mongoose from 'mongoose';

const collection = 'Users';

const schema = new mongoose.Schema({
    first_name: {
        type: String,
        index: true,
        required: true
    },
    last_name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true 
    },
    age: {
        type: Number,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        default: 'user',
        enum: ['user', 'admin'] // Solo permite estos dos valores
    },
    pets: {
        type: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Pets"
            }
        ],
        default: [] 
    }
});

const userModel = mongoose.model(collection, schema);

export default userModel;