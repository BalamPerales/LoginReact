import { NavLink } from "react-router-dom";
import "./Home.css";
import Contexto from "../context/Contexto";
import { useContext } from "react";
import Swal from "sweetalert2";

const Home = () => {
  const {usuario, cerrar_sesion} = useContext(Contexto);
  const logout = () =>{
    Swal.fire({
      icon:"success",
      title:"Cerrando sesion",
      text:"Estas siendo redirigido"
    });
    cerrar_sesion();
  }

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 home-wrapper">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              
              <div className="home-top-bar" />

              <div className="card-body p-5 text-center bg-white">
                <span className="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-3 fw-semibold">Bienvenido </span>
                
                <h1 className="display-5 fw-bold text-dark mb-3">Home</h1>
                
                <p className="text-muted mb-4">Aquí es el home</p>

                <p>{usuario?.usuario || "Invitado"}</p>

                <div className="d-grid gap-3">
                  <NavLink to="/login" className="btn btn-lg text-white fw-semibold shadow-sm border-0 btn-login-gradient">Login</NavLink>
                  <NavLink to="/registro" className="btn btn-outline-primary btn-lg fw-semibold">Registro</NavLink>
                </div>

                <button className="btn btn-danger mt-3" onClick={logout}>Cerrar Sesion</button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;