const Client = require('../models/clientModel');
const db = require('../config/db');

exports.addClient = (req, res) => {
    const { numCompte, nom, solde } = req.body;

    Client.create({ numCompte, nom, solde }, (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: "Insertion échouée" });
        }
        res.status(201).json({ message: "Insertion réussie" });
    });
};

exports.getClients = (req, res) => {
    Client.getAll((err, results) => {
        if (err) {
            console.log("ERREUR SQL:", err);
            return res.status(500).json(err);
        }
        res.json(results);
    });
};
exports.updateClient = (req, res) => {
    const id = req.params.id;
    const { numCompte, nom, solde } = req.body;

    console.log("Tentative de modif pour ID:", id, "avec", nom);
    const sql = "UPDATE client SET numCompte = ?, nom = ?, solde = ? WHERE numCompte = ?";

    db.query(sql, [numCompte, nom, solde, id], (err, result) => {
        if (err) return res.status(500).json({ message: "Modification échouée" });

        if (result.affectedRows === 0) {
            return res.json({ message: "REUSSITE MAIS id non retrouvable en base" });
        }

        res.json({ message: "Modification réussie" });
    });
};
exports.getOneClient = (req, res) => {
    const { id } = req.params;
    db.query("SELECT * from client WHERE numCompte = ?", [id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result[0]);
    })
}
exports.deleteClient = (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM client WHERE numCompte = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ message: "Suppression échouée" });
        res.json({ message: "Suppression réussie" });
    });
};

exports.getStats = (req, res) => {
    const sql = `
        SELECT SUM(solde) as total,
            MIN(solde) as minimal,
            MAX(solde) as maximal,
            COUNT(*) as nbclients
            FROM client`;
    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result[0]);
    });
}

// exports.getClient = async (req, res) =>{
//     try{
//         const client = await Client.getAll();
//         res.json(client);

//     }
//     catch (error){
//         res.status(500).json({error: error.message});
//     }
// }

// exports.createClient = async (req, res) =>{
//     try{
//         const {numCompte,nom,solde} =req.body;
//         const result = await Client.create(nom, nom, solde);
//         res.json(result);
//     }
//     catch(error) {
//         res.status(500).json({ error: error.message});
//     }
// };