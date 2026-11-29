const mysql = require('mysql2');

// Le mot de passe n'est plus écrit dans le code :
// il est lu dans la variable d'environnement DB_PASSWORD.
const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'projet_examen'
});

module.exports = db;
