import { useNavigate } from "react-router-dom";
import photo from "../assets/LoginLogo.png"
import { useState,useEffect } from 'react';
import axios from 'axios';

function Accueil() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
      e.preventDefault();
      axios.post('http://localhost:5000/api/login', {email, password})
      .then(res => {
        alert ("Bienvenue " + res.data.user.nom );
        navigate('/liste');
      })
      .catch(err => {
        setError("Identifiants invalides");
      })
    };
    // const goToListe = () => {
    //     navigate('/liste')
    // }
     const [users, setUsers] = useState([]);

//   useEffect(() => {
//     axios.get('http://localhost:5000/api/users')
//     .then(res => {setUsers(res.data);})
//     .catch(err => {console.error("Erreur frontend: ",err);
//   });
     
   
//   }, []);
    return (
      <>
        <h1 className="text-center mb-5 mt-5 text-white">Login</h1>
        {/* <h1>Utilisateurs</h1>
        {users.map((user) => (
          <p key={user.id}>{user.nom}</p>
        ))}

        <div>
          {users.map((user) => (
            <p key={user.id}>{user.email}</p>
          ))}
        </div> */}

        <div className="card p-4 w-50 mx-auto d-flex flex-row flex-nowrap align-items-center">
          <div className="w-50 pe-1 mt-5">
            <form onSubmit={handleLogin}>

                  <div className="d-flex align-items-center mb-3">
              <label className="me-3" style={{ width: "100px" }}>
                Email:{" "}
              </label>
              <div className="form-outline">
                <input
                  type="email"
                  placeholder="Entrer votre email"
                  className="form-control" onChange={e => setEmail(e.target.value)} required
                />
              </div>
            </div>

            <div className="d-flex align-items-center mb-3">
              <label className="me-3" style={{ width: "100px" }}>
                Password:{" "}
              </label>
              <div className="form-outline">
                <input
                  type="password"
                  placeholder="password"
                  className="form-control"
                  onChange={e => setPassword(e.target.value)} required
                />
              </div>
            </div>

            <div className="mt-4 mb-5" style={{ marginLeft: "" }}>
              <button type="submit" className="btn btn-primary w-100">
                Login
              </button>
            </div>
            </form>
            
          </div>
          {error && <p style={{color: 'red'}}>{error}</p>}
          <div className="w-50 p-0 d-flex">
            <img
              src={photo}
              alt="loginPhoto"
              className="w-100 h-100"
              style={{}}
            />
          </div>
        </div>
      </>
    );
}

export default Accueil;