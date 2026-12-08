import { NavLink, useNavigate } from "react-router-dom";
import "./Login.css";
import Contexto from "../context/Contexto";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";

const Login = () => {
  const {register,handleSubmit,formState:{errors}} = useForm();
  const {login} = useContext(Contexto);
  const navegacion = useNavigate();
  const API = import.meta.env.VITE_API_URL;
  const validacion = {

  }
  const onSubmit = (data) =>{
    login({usuario:data.email});
    Swal.fire({
      icon:"success",
      title:"Acceso correcto",
      text:"Estas siendo redirigido..."
    });
    navegacion("/", {replace:true});
  }
  return (
    <div className="d-flex align-items-center justify-content-center auth-wrapper">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="auth-top-bar" />

              <div className="card-body p-4 p-md-5 bg-white">
                <div className="text-center mb-4">
                  <h1 className="h3 fw-bold text-dark">Iniciar Sesión</h1>
                  <p className="text-muted small">Ingresa tus credenciales para acceder</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="mb-3">
                    <label htmlFor="correo" className="form-label fw-semibold">
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      id="correo"
                      className="form-control form-control-lg"
                      placeholder="ejemplo@gmail.com"
                      {...register("email", { required: "El correo es obligatorio" })}
                    />
                    {errors.email && <small className="text-danger">{errors.email.message}</small>}
                  </div>

                  <div className="mb-4">
                    <label htmlFor="password" className="form-label fw-semibold">
                      Contraseña
                    </label>
                    <input
                      type="password"
                      id="password"
                      className="form-control form-control-lg"
                      placeholder="••••••••"
                      {...register("password", { required: "La contraseña es obligatoria" })}
                    />
                    {errors.password && <small className="text-danger">{errors.password.message}</small>}
                  </div>

                  <div className="d-grid mb-3">
                    <button type="submit" className="btn btn-lg text-white fw-semibold shadow-sm border-0 btn-auth-gradient">Entrar</button>
                  </div>
                </form>

                <div className="text-center mt-4 pt-2 border-top">
                  <p className="text-muted small mb-1"><NavLink to="/registro" className="auth-link">Registro</NavLink></p>
                  <NavLink to="/" className="text-muted small text-decoration-none">Home</NavLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;