import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

function AjoutClient() {
    const [formData, setFormData] = useState({
        numCompte: '',
        nom: '',
        solde: ''
    });

    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const navigate = useNavigate()

    const goToListe = () => {
        navigate('/liste')
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post('http://localhost:5000/api/clients', formData)
            .then(res => {
                setMessage(res.data.message);
                setIsError(false);

                Swal.mixin({
                    toast: true,
                    position: "bottom-end",
                    showConfirmButton: false,
                    timer: 5000,
                    timerProgressBar: true,
                    didOpen: (toast) => {
                        toast.onmouseenter = Swal.stopTimer;
                        toast.onmouseleave = Swal.resumeTimer;
                    }
                }).fire({
                    icon: "success",
                    title: "client ajoute avec success"
                });

                setFormData({ numCompte: '', nom: '', solde: '' });
                goToListe();

            })


            .catch(err => {
                Swal.fire("Insertion Echoue "),
                    setIsError(true);
            })
    }


    return (
        <>
            <h1 className="text-center mb-5 text-white">Ajouter un Client Bancaire</h1>

            <form onSubmit={handleSubmit} >
                <div className="card p-4 w-50 mx-auto">

                    <div className="d-flex align-items-center mb-3 mt-3">
                        <label className="me-3" style={{ width: "120px" }}>Num Compte: </label>
                        <div className="form-outline" >
                            <input type="text" className="form-control" value={formData.numCompte}
                                onChange={(e) => setFormData({ ...formData, numCompte: e.target.value })} required />
                        </div>
                    </div>

                    <div className="d-flex align-items-center mb-3">
                        <label className="me-3" style={{ width: "120px" }}>Nom du client: </label>
                        <div className="form-outline" >
                            <input type="text" className="form-control" value={formData.nom}
                                onChange={(e) => setFormData({ ...formData, nom: e.target.value })} required />
                        </div>
                    </div>

                    <div className="d-flex align-items-center mb-3">
                        <label className="me-3" style={{ width: "120px" }}>Solde: </label>
                        <div className="form-outline" >
                            <input type="number" placeholder="0" className="form-control" value={formData.solde}
                                onChange={(e) => setFormData({ ...formData, solde: e.target.value })} required />
                        </div>
                    </div>

                    <div className="d-flex align-items-center mt-4 mb-5 gap-5" style={{ marginLeft: "140px" }}>
                        <button onClick={goToListe} className="btn btn-outline-dark">Annuler</button>
                        <button type="submit" className="btn btn-success">Ajouter</button>

                    </div>
                </div>

            </form>

            {message && (
                <p style={{
                    marginTop: '20px',
                    fontWeight: 'bold',
                    fontSize: '40px',
                    color: isError ? 'red' : 'green',
                    textAlign: 'center'
                }} >
                    {message}
                </p>
            )}
        </>
    )
}

export default AjoutClient;