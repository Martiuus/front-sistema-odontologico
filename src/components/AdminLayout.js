    import { NavLink, Outlet, useNavigate } from 'react-router-dom';

    function AdminLayout() {
      const navigate = useNavigate();

      const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
      };

      return (
        <div>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Panel de Administración</h2>
            <button onClick={handleLogout} className="btn btn-danger">
              Cerrar Sesión
            </button>
          </div>
          <div className="row">
            <div className="col-md-3">
              <div className="list-group">
                <NavLink to="/admin/reservations" className="list-group-item list-group-item-action">
                  Gestionar Reservas
                </NavLink>
                <NavLink to="/admin/services" className="list-group-item list-group-item-action">
                  Gestionar Servicios
                </NavLink>
              </div>
            </div>
            <div className="col-md-9">
              <Outlet />
            </div>
          </div>
        </div>
      );
    }

    export default AdminLayout;
    