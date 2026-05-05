import { useNavigate } from "react-router-dom";

import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from 'axios';
import Swal from "sweetalert2";
import 'sweetalert2/themes/bootstrap-5.css'


function UpdateClient() {
    const { id } = useParams();
    const navigate = useNavigate()

    const goToListe = () => {
        navigate('/liste')
    }
    const [client, setClient] = useState({
        numCompte: "",
        nom: "",
        solde: ""

    });
    const [message, setMessage] = useState('');

    useEffect(() => {
        axios.get(`http://localhost:5000/api/clients/${id}`)
            .then(res => {
                setClient(res.data || {
                    numCompte: "",
                    nom: "",
                    solde: ""
                });
            })
            .catch(err => console.error(err));
    }, [id]);

    const handleUpdate = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:5000/api/clients/${id}`, client)
            .then(res => {

                Swal.mixin({
                    toast: true,
                    position: "bottom-end",
                    showConfirmButton: false,
                    timer: 4000,
                    timerProgressBar: true,
                    didOpen: (toast) => {
                        toast.onmouseenter = Swal.stopTimer;
                        toast.onmouseleave = Swal.resumeTimer;
                    }
                }).fire({
                    icon: "success",
                    title: "donne modifie"
                });

                navigate('/liste', { state: { successMsg: "" } });
            })
            .catch(() => setMessage("Modification échouée"));
    }

    return (
        <>
            <h1 className="text-center mb-5 text-white">Modifier le client n° {id}</h1>

            <form action="" onSubmit={handleUpdate}>

                <div className="card p-4 w-50 mx-auto">

                    <div className="d-flex align-items-center mb-3 mt-3">
                        <label className="me-3" style={{ width: "120px" }}>Num Compte: </label>
                        <div className="form-outline" >
                            {/* <input readOnly type="text" className="form-control" value={client.numCompte}
                                onChange={e => setClient({ ...client, numCompte: e.target.value })} /> */}
                            <input readOnly type="text" className="form-control" value={client.numCompte}
                            />
                        </div>
                    </div>

                    <div className="d-flex align-items-center mb-3">
                        <label className="me-3" style={{ width: "120px" }}>Nom: </label>
                        <div className="form-outline" >
                            <input type="text" className="form-control" value={client.nom}
                                onChange={e => setClient({ ...client, nom: e.target.value })} />
                        </div>
                    </div>

                    <div className="d-flex align-items-center mb-3">
                        <label className="me-3" style={{ width: "120px" }}>Solde: </label>
                        <div className="form-outline" >
                            <input type="number" placeholder="0" className="form-control" value={client.solde}
                                onChange={e => setClient({ ...client, solde: e.target.value })} />
                        </div>
                    </div>

                    <div className="d-flex align-items-center mt-4 mb-5 gap-5" style={{ marginLeft: "140px" }}>
                        <button type="button" onClick={goToListe} className="btn btn-outline-dark">Annuler</button>
                        <button className="btn btn-success" type="submit">Modifier</button>

                    </div>
                </div>
            </form>
            {message && <p>{message}</p>}
        </>
    )
}

export default UpdateClient;