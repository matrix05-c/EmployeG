const db = require('../config/db');

const Client = {
    create: (data, callback) =>{
        db.query('INSERT INTO client SET ?', data, callback);
    },
    getAll: (callback)  =>{
        db.query('SELECT * FROM client', callback);
    },
    
    update: (id, data, callback) => {
        db.query('UPDATE client SET ? WHERE numCompte = ?', [data, id], callback);

    },
    delete: (id, callback) =>{
        db.query('DELETE FROM client WHERE numCompte = ?', id, callback);
    }
};

module.exports = Client;