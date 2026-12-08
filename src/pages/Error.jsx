import { NavLink } from 'react-router-dom'; 

const Error = () => {

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="text-center p-4 bg-white rounded shadow-sm" style={{ maxWidth: '450px', width: '90%' }}>
        <h1 className="display-1 fw-bold text-danger">404</h1>
        <p className="fs-3 fw-semibold text-dark">Página no encontrada</p>
        <p className="text-muted mb-4">La ruta que intentas buscar no existe</p>
        
        <NavLink to='/login' className="btn btn-outline-success">Login</NavLink>

      </div>
    </div>
  );
};

export default Error;
