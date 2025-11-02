const { default: mongoose } = require("mongoose");

const appareilSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Device name is required'],
            trim: true,
        },
        status: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Appareil', appareilSchema);