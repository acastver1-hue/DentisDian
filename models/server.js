const express = require("express");
const mongoose = require("mongoose");
const usuarioSchema = new mongoose.Schema({
    usuario: String,
    password: String,
    rol: String
});

const Usuario = mongoose.model("Usuario", usuarioSchema);
const cors = require("cors");
const bcrypt = require("bcryptjs");
const app = express();
const Cita = require("./models/Cita");
const Paciente = require("./models/Paciente");

app.use(express.json());

// Middleware
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB conectado"))
    .catch(err => console.log(err));

// Ruta de prueba
app.get("/", (req, res) => {
    res.send("Servidor funcionando");
});

// Levantar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Servidor en puerto " + PORT);
});



// Guardar cita
app.post("/citas", async (req, res) => {
    try {
        const nuevaCita = new Cita(req.body);
        await nuevaCita.save();
        res.send("Cita guardada");
    } catch (error) {
        res.status(500).send(error);
    }
});

// Obtener citas
app.get("/citas", async (req, res) => {
    const citas = await Cita.find().populate("paciente");
    res.json(citas);
});

//Eliminar citas
app.delete("/citas/:id", async (req, res) => {
    try {
        await Cita.findByIdAndDelete(req.params.id);
        res.send("Cita eliminada");
    } catch (error) {
        res.status(500).send(error);
    }
});

//Modificar citas
app.put("/citas/:id", async (req, res) => {
    try {
        await Cita.findByIdAndUpdate(req.params.id, req.body);
        res.send("Cita actualizada");
    } catch (error) {
        res.status(500).send(error);
    }
});




// Crear paciente
app.post("/pacientes", async (req, res) => {
    try {
        const nuevo = new Paciente(req.body);
        await nuevo.save();
        res.send("Paciente guardado");
    } catch (error) {
        res.status(500).send(error);
    }
});

// Obtener pacientes
app.get("/pacientes", async (req, res) => {
    const pacientes = await Paciente.find();
    res.json(pacientes);
});

// Eliminar paciente
app.delete("/pacientes/:id", async (req, res) => {
    await Paciente.findByIdAndDelete(req.params.id);
    res.send("Paciente eliminado");
});

//Usuarios
app.post("/usuarios", async (req, res) => {

    try {
        let { usuario, password, rol } = req.body;

        let hash = await bcrypt.hash(password, 10);

        let nuevoUsuario = new Usuario({
            usuario,
            password: hash,
            rol
        });

        await nuevoUsuario.save();

        res.json({ ok: true });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.post("/login", async (req, res) => {

    try {
        let { usuario, password } = req.body;

        let user = await Usuario.findOne({ usuario });

        if(!user){
            return res.json({ ok: false });
        }

        // Comparar contraseña
        let valido = await bcrypt.compare(password, user.password);

        if(!valido){
            return res.json({ ok: false });
        }

        res.json({
            ok: true,
            usuario: {
                id: user._id,
                usuario: user.usuario,
                rol: user.rol
            }
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});