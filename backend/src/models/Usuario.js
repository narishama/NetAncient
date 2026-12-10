
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const schema = new mongoose.Schema(
    {
        nombre: { type: String, required: true, trim: true, maxlength: 100 },
        apellido: { type: String, required: true, trim: true, maxlength: 100 },
        correo: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
            select: false,
        },
        correoConfirmado: {
            type: Boolean,
            default: false,
        },
        tokenConfirmacion: {
            type: String,
            select: false,
        },
        tokenConfirmacionExpira: {
            type: Date,
        },
    },
    {
        timestamps: true,
    },
);

schema.pre("save", async function () {
    if (this.isModified("password"))
        this.password = await bcrypt.hash(this.password, 12);
});

schema.methods.compararPassword = function (password) {
    return bcrypt.compare(password, this.password);
};

export default mongoose.model("Usuario", schema);
