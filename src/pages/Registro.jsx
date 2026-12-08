import { NavLink } from "react-router-dom";
import "./Login.css";

const Registro = () => {

  return (
    <div className="d-flex align-items-center justify-content-center auth-wrapper">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="auth-top-bar" />

              <div className="card-body p-4 p-md-5 bg-white">
                <div className="text-center mb-4">
                  <h1 className="h3 fw-bold text-dark">Crear Cuenta</h1>
                  <p className="text-muted small">Completa tus datos para registrarte</p>
                </div>

                  <div className="mb-3">
                    <label htmlFor="nombre" className="form-label fw-semibold">Nombre</label>
                    <input type="text" id="nombre" className="form-control" placeholder="Nombre"/>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="apellido_paterno" className="form-label fw-semibold">
                        Apellido Paterno
                      </label>
                      <input type="text" id="apellido_paterno" className="form-control" placeholder="Apellido paterno"/>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="apellido_materno" className="form-label fw-semibold">Apellido Materno</label>
                      <input type="text" id="apellido_materno" className="form-control" placeholder="Apellido materno"/>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="correo" className="form-label fw-semibold">Correo electrónico</label>
                    <input type="email" id="correo" className="form-control" placeholder="ejemplo@gmail.com"
                    />
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="password" className="form-label fw-semibold">Contraseña</label>
                      <input type="password" id="password" className="form-control" placeholder="••••••••"/>
                    </div>

                    <div className="col-md-6 mb-4">
                      <label htmlFor="fecha_nacimiento" className="form-label fw-semibold">Fecha de nacimiento</label>
                      <input type="date" id="fecha_nacimiento" className="form-control"/>
                    </div>
                  </div>

                  <div className="d-grid mb-3">
                    <button type="submit" className="btn btn-lg text-white fw-semibold shadow-sm border-0 btn-auth-gradient">Registrarme</button>
                  </div>

                <div className="text-center mt-4 pt-2 border-top">
                  <p className="text-muted small mb-1"><NavLink to="/login" className="auth-link">Login</NavLink></p>
                  <NavLink to="/" className="text-muted small text-decoration-none">Volver al inicio</NavLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registro;