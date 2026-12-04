const express = require('express');
const mysql = require('mysql2');


const cors = require('cors');
app.use(cors());

const app = express();
app.use(express.json());


const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'naprendszer',
    port: 3307
});

db.connect((err) => {
    if (err) {
        console.error('Hiba az adatbázis csatlakozáskor:', err);
        return;
    }
    console.log('Sikeres kapcsolat az adatbázissal!');
});

// 3.
app.get('/bolygok', (req, res) => {
    const sql = `
        SELECT * 
        FROM bolygok 
        ;
    `;
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json(results);
    });
});

// 4. 
app.delete('/api/torles/:id', (req, res) => {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({ error: 'Hiányzó id paraméter!' });
    }

    const sql = 'DELETE FROM bolygok WHERE bolygo_id = ?;';
    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'A megadott azonosítóval nem található bolygó.' });
        }   
        res.status(200).json({ message: 'Sikeres törlés!' });
    });
});

// 7. 
app.post('/api/ujbolygo', (req, res) => {
    const {
        neve,
        tipus_id,
        tomeg,
        egyenlitori_sugar,
        holdak_szama,
        nap_tavolsag,
        fold_tavolsag,
        leiras,
        url
    } = req.body;

    if (!neve) {
        return res.status(400).json({ message: 'A név megadása kötelező' });
    }
    if (!tipus_id || tomeg === undefined || egyenlitori_sugar === undefined || holdak_szama === undefined || nap_tavolsag === undefined || !leiras) {
        return res.status(400).json({ message: 'Minden kötelező mező megadása szükséges!' });
    }

    const sql = `
        INSERT INTO bolygok (neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras, url) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);
    `;
    const values = [
        neve,
        tipus_id,
        tomeg,
        egyenlitori_sugar,
        holdak_szama,
        nap_tavolsag,
        fold_tavolsag ?? null,
        leiras,
        url || ''
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({
            message: 'Sikeres rögzítés!',
            bolygo_id: result.insertId
        });
    });
});

// 8. 
app.get('/api/tipus', (req, res) => {
    const sql = 'SELECT tipus_id, tipus_neve FROM bolygo_tipusok;';
    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(200).json(results);
    });
});







const PORT = 3000;
app.listen(PORT, () => {
    console.log(`A szerver fut a http://localhost:${PORT} címen.`);
});