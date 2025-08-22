    import React, { useState, useEffect } from 'react';

    function AdminServicesPage() {
      const [services, setServices] = useState([]);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState('');
      const [formData, setFormData] = useState({ name: '', description: '', price: '', duration_minutes: '' });
      const [isEditing, setIsEditing] = useState(null);

      const token = localStorage.getItem('token');
      useEffect(() => {
        const fetchServices = async () => {
          try {
            const response = await fetch('http://localhost:4000/api/services');
            if (!response.ok) throw new Error('Error al cargar los servicios');
            const data = await response.json();
            setServices(data);
          } catch (err) {
            setError(err.message);
          } finally {
            setLoading(false);
          }
        };
        fetchServices();
      }, []);

      const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
      };

      const handleSubmit = async (e) => {
        e.preventDefault();
        const method = isEditing ? 'PUT' : 'POST';
        const url = isEditing 
          ? `http://localhost:4000/api/services/${isEditing}` 
          : 'http://localhost:4000/api/services';

        try {
          const response = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
            body: JSON.stringify(formData),
          });
          if (!response.ok) throw new Error(isEditing ? 'Error al actualizar' : 'Error al crear');
          setLoading(true);
          const fetchResponse = await fetch('http://localhost:4000/api/services');
          const data = await fetchResponse.json();
          setServices(data);

        } catch (err) {
          alert(`Error: ${err.message}`);
        } finally {
          resetForm();
          setLoading(false);
        }
      };

      const handleDelete = async (id) => {
        try {
          const response = await fetch(`http://localhost:4000/api/services/${id}`, {
            method: 'DELETE',
            headers: { 'x-auth-token': token },
          });
          if (!response.ok) throw new Error('Error al eliminar');
          setServices(services.filter(s => s.id !== id));
        } catch (err) {
          alert(`Error: ${err.message}`);
        }
      };

      const handleEdit = (service) => {
        setIsEditing(service.id);
        setFormData({
          name: service.name,
          description: service.description,
          price: service.price,
          duration_minutes: service.duration_minutes,
        });
      };

      const resetForm = () => {
        setIsEditing(null);
        setFormData({ name: '', description: '', price: '', duration_minutes: '' });
      };

      if (loading) return <p>Cargando...</p>;
      if (error) return <p className="text-danger">Error: {error}</p>;

      return (
        <div>
          <div className="card mb-4">
            <div className="card-body">
              <h3 className="card-title">{isEditing ? 'Editar Servicio' : 'Crear Nuevo Servicio'}</h3>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Nombre del Servicio" className="form-control" required />
                </div>
                <div className="mb-3">
                  <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Descripción" className="form-control"></textarea>
                </div>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="Precio (S/)" className="form-control" required />
                  </div>
                  <div className="col-md-6 mb-3">
                    <input type="number" name="duration_minutes" value={formData.duration_minutes} onChange={handleChange} placeholder="Duración (minutos)" className="form-control" required />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary">{isEditing ? 'Actualizar' : 'Crear'}</button>
                {isEditing && <button type="button" onClick={resetForm} className="btn btn-secondary ms-2">Cancelar Edición</button>}
              </form>
            </div>
          </div>
          <h3>Lista de Servicios</h3>
          <div className="table-responsive">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Precio</th>
                  <th>Duración</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {services.map(service => (
                  <tr key={service.id}>
                    <td>{service.name}</td>
                    <td>S/ {parseFloat(service.price).toFixed(2)}</td>
                    <td>{service.duration_minutes} min</td>
                    <td>
                      <button onClick={() => handleEdit(service)} className="btn btn-warning btn-sm me-2">Editar</button>
                      <button onClick={() => handleDelete(service.id)} className="btn btn-danger btn-sm">Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    export default AdminServicesPage;
    