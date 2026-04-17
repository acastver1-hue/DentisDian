const mongoose = require("mongoose");

const pacienteSchema = new mongoose.Schema({
    nombre: String,
    telefono: String,
    email: String
});

module.exports = mongoose.model("Paciente", pacienteSchema);