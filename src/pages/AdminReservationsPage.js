import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminReservationsPage() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchReservations = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }
      try {
        setLoading(true);
        const response = await fetch('http://localhost:4000/api/reservations', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'x-auth-token': token,
          },
        });
        
        if (response.status === 401) {
          localStorage.removeItem('token');
          navigate('/login');
          return;
        }

        if (!response.ok) {
          throw new Error('Error al obtener las reservas');
        }

        const data = await response.json();
        setReservations(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReservations();
  }, [navigate]);

  const handleUpdateStatus = async (id, status) => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:4000/api/reservations/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token,
        },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error('Error al actualizar el estado');
      setReservations(reservations.map(r => r.id === id ? { ...r, status } : r));
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:4000/api/reservations/${id}`, {
        method: 'DELETE',
        headers: { 'x-auth-token': token },
      });
      if (!response.ok) throw new Error('Error al eliminar la reserva');
      setReservations(reservations.filter(r => r.id !== id));
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  if (loading) return <p>Cargando reservas...</p>;
  if (error) return <p className="text-danger">Error: {error}</p>;

  return (
    <div className="table-responsive">
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Servicio</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {reservations.length > 0 ? (
            reservations.map((res) => (
              <tr key={res.id}>
                <td>{res.customer_name}</td>
                <td>{res.service_name}</td>
                <td>{new Date(res.reservation_date).toLocaleDateString()}</td>
                <td>{res.reservation_time}</td>
                <td>
                  <span className={`badge bg-${res.status === 'confirmed' ? 'success' : res.status === 'pending' ? 'warning' : 'secondary'}`}>
                    {res.status}
                  </span>
                </td>
                <td>
                  {res.status === 'pending' && (
                    <button onClick={() => handleUpdateStatus(res.id, 'confirmed')} className="btn btn-success btn-sm me-2">
                      Confirmar
                    </button>
                  )}
                  {res.status !== 'canceled' && (
                      <button onClick={() => handleUpdateStatus(res.id, 'canceled')} className="btn btn-warning btn-sm me-2">
                      Cancelar
                    </button>
                  )}
                  <button onClick={() => handleDelete(res.id)} className="btn btn-danger btn-sm">
                    Eliminar
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="6" className="text-center">No hay reservas.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminReservationsPage;
