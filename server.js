const express = require('express');
const sql = require('mssql');
const db = require('./db');

const app = express();

app.use(express.json());
app.use(express.static('public'));

// HOME API
app.get('/', (req, res) => {
    res.send('Welcome to ToDo Application!');
});

// GET API - Fetch all tasks
app.get('/tasks', async (req, res) => {
    try {
        const pool = await db;
        const result = await pool.request()
            .query('SELECT * FROM Tasks');

        res.json(result.recordset);
    } catch (err) {
        console.log(err);
        res.status(500).send(err.message);
    }
});

// POST API - Add a new task
app.post('/tasks', async (req, res) => {
    console.log('POST request received');

    try {
        const { title, description } = req.body;

        const pool = await db;

        await pool.request()
            .input('title', sql.VarChar, title)
            .input('description', sql.VarChar, description)
            .query(`
                INSERT INTO Tasks (title, description)
                VALUES (@title, @description)
            `);

        res.send('Task added successfully!');
    } catch (err) {
        console.log(err);
        res.status(500).send(err.message);
    }
});

// PUT API - Update an existing task
app.put('/tasks/:id', async (req, res) => {
    console.log('PUT request received');

    try {
        const id = parseInt(req.params.id);
        const { title, description, status } = req.body;

        if (isNaN(id)) {
            return res.status(400).send('Invalid task ID');
        }

        const pool = await db;

        const result = await pool.request()
            .input('id', sql.Int, id)
            .input('title', sql.VarChar, title)
            .input('description', sql.VarChar, description)
            .input('status', sql.VarChar, status)
            .query(`
                UPDATE Tasks
                SET title = @title,
                    description = @description,
                    status = @status
                WHERE id = @id
            `);

        if (result.rowsAffected[0] === 0) {
            return res.status(404).send('Task not found');
        }

        res.send('Task updated successfully!');
    } catch (err) {
        console.log(err);
        res.status(500).send(err.message);
    }
});

// DELETE API - Delete an existing task
app.delete('/tasks/:id', async (req, res) => {
    console.log('DELETE request received');

    try {
        const id = parseInt(req.params.id);

        if (isNaN(id)) {
            return res.status(400).send('Invalid task ID');
        }

        const pool = await db;

        const result = await pool.request()
            .input('id', sql.Int, id)
            .query(`
                DELETE FROM Tasks
                WHERE id = @id
            `);

        if (result.rowsAffected[0] === 0) {
            return res.status(404).send('Task not found');
        }

        res.send('Task deleted successfully!');
    } catch (err) {
        console.log(err);
        res.status(500).send(err.message);
    }
});

// START SERVER
app.listen(3000, () => {
    console.log('Server running on port 3000');
});