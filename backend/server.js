const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '', // Ajusta tu contraseña local
    database: 'stocksync_db'
});

// Obtener todos los productos (Usado por Web, Escritorio y Móvil)
app.get('/api/productos', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM productos ORDER BY id DESC');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Registrar nuevo producto
app.post('/api/productos', async (req, res) => {
    const { codigo, nombre, categoria, stock, precio } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO productos (codigo, nombre, categoria, stock, precio) VALUES (?, ?, ?, ?, ?)',
            [codigo, nombre, categoria, stock, precio]
        );
        res.status(201).json({ id: result.insertId, mensaje: 'Producto creado' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Actualizar stock (Ideal para probar desde la App Móvil)
app.put('/api/productos/:id/stock', async (req, res) => {
    const { stock } = req.body;
    try {
        await pool.query('UPDATE productos SET stock = ? WHERE id = ?', [stock, req.params.id]);
        res.json({ mensaje: 'Stock actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Eliminar un producto por ID
app.delete('/api/productos/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM productos WHERE id = ?', [req.params.id]);
        res.json({ mensaje: 'Producto eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000, () => console.log('API StockSync corriendo en http://localhost:3000'));
