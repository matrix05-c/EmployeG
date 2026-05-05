 const db = require('../config/db');

 const User = {
    getAll: (callback) =>{
        db.query('SELECT * FROM users', (err, rows) => {
            if(err) return callback(err,null);
            callback(null, rows);
        })
    },
    findByEmail: (email, callback) => {
        const sql = "SELECT * FROM users WHERE email = ?";
        db.query(sql, [email], (err, result) => {
            if(err) return callback(err, null)
            callback(null,result[0]);
        });
    }
    // create : (nom, email, password, callback) => {
    //   db.query(
    //     'INSERT INTO users(nom,email,password, callback) VALUES (?,?,?)',
    //         [nom, email, password],
    //         (err, result) => {
    //         if(err) return callback(err,null);
    //         callback(null, result);
    //          } 
    //   );
    // }
};

module.exports = User;