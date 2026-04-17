const mongoose = require("mongoose");

const citaSchema = new mongoose.Schema({
    paciente: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Paciente"
    },
    fecha: String,
    hora: String,
    estado: {
        type: String,
        default: "Pendiente"
    }
});

module.exports = mongoose.model("Cita", citaSchema);