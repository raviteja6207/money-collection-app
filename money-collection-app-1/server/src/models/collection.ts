import { Schema, model } from 'mongoose';

const collectionSchema = new Schema({
    customerName: {
        type: String,
        required: true,
    },
    serviceType: {
        type: String,
        enum: ['Cable', 'Internet'],
        required: true,
    },
    paymentAmount: {
        type: Number,
        required: true,
    },
    paymentDate: {
        type: Date,
        default: Date.now,
    },
    collectorId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    paymentMethod: {
        type: String,
        enum: ['Cash', 'Credit Card', 'Bank Transfer'],
        required: true,
    },
}, {
    timestamps: true,
});

const Collection = model('Collection', collectionSchema);

export default Collection;