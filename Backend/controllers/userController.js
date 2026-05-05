const User = require('../models/userModel');


exports.login = (req, res) => {
    const {email, password} = req.body;

    User.findByEmail(email, (err, user) => {
        if(err) return res.status(500).json({ message: "Erreur serveur"});
        if(user && user.password === password){
            res.status(200).json({
                message: "Connexion réussie",
                user: {id: user.id, nom: user.nom}
            });
        }
        else{
            res.status(401).json({ message: "Email ou mot de passe incorrect"});
        }
    }) ;
}
// exports.getUsers = (req, res) =>{
//     User.getAll((err, results) => {
//         if (err) {
//             console.error(err);
//             return res.status(500).json({error : "Erreur lors de la récuperation"});

//         }
//         res.json (results);
//     })
// }

// exports.createUser = async (req, res) =>{
//     try{
//         const {nom, email, password} =req.body;
//         const result = await User.create(nom, email, password);
//         res.json(result);
//     }
//     catch(error) {
//         res.status(500).json({ error: error.message});
//     }
// };

// exports.getUsers = async (req, res) =>{
//     try{
//         const users = await User.getAll();
//         res.json(users);

//     }
//     catch (error){
//         res.status(500).json({error: error.message});
//     }
// }

// exports.createUser = async (req, res) =>{
//     try{
//         const {nom, email, password} =req.body;
//         const result = await User.create(nom, email, password);
//         res.json(result);
//     }
//     catch(error) {
//         res.status(500).json({ error: error.message});
//     }
// };