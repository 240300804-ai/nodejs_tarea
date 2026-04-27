// Import the Express module
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// "Bases de datos" simuladas
let clientes = [];
const productos = [
    { id: 101, nombre: "Laptop", precio: 1200 },
    { id: 102, nombre: "Teclado Mecánico", precio: 100 },
    { id: 103, nombre: "Monitor 24 pulgadas", precio: 250 }
];

// --- PUNTO 8: Ruta modificada a /clientes y parámetros actualizados ---

app.get('/clientes', (req, res) => {
    res.status(200).json(clientes);
});

app.post('/clientes', (req, res) => {
    const nuevoCliente = req.body;
    clientes.push(nuevoCliente);
    // Aquí el body que mandarás en Postman será:
    // {"nombre": "Pedro Emilio", "correo": "asd@company.com"}
    res.status(201).json({ 
        mensaje: "Cliente registrado exitosamente", 
        cliente: nuevoCliente 
    });
});


// Define a route for PUT requests
app.put('/clientes/:id', (req, res) => {
    const clientesId = req.params.id;
    const updatedclientes = req.body;
    res.json({ message: `cliente con ID ${clientesId} actualizado`, updatedclientes });
});

// Define a route for DELETE requests
app.delete('/clientes/:id', (req, res) => {
    const clientesId = req.params.id;
    res.json({ message: `cliente con ID ${clientesId} eliminado` });
});

app.get('/productos', (req, res) => {
    res.status(200).json(productos);
});

// Start the server
app.listen(PORT, () => {
    console.log(`nuestro servidor se esta ejecutando en http://localhost:${PORT}/clientes viva los gringos`);
});
