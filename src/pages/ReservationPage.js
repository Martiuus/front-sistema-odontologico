    import React, { useState, useEffect } from 'react';

    function ReservationPage() {
      const [services, setServices] = useState([]);
      const [formData, setFormData] = useState({
        customer_name: '',
        customer_email: '',
        service_id: '',
        reservation_date: '',
        reservation_time: '',
        notes: ''
      });
      const [message, setMessage] = useState('');
      const [availableTimes, setAvailableTimes] = useState([]);
      const [loadingTimes, setLoadingTimes] = useState(false);

      useEffect(() => {
        const fetchServices = async () => {
          try {
            const response = await fetch('http://localhost:4000/api/services');
            const data = await response.json();
            setServices(data);
          } catch (error) {
            console.error('Error al cargar servicios:', error);
          }
        };
        fetchServices();
      }, []);
      useEffect(() => {
        if (formData.reservation_date) {
          setLoadingTimes(true);
          const fetchAvailability = async () => {
            try {
              const response = await fetch(`http://localhost:4000/api/reservations/availability?date=${formData.reservation_date}`);
              const bookedTimes = await response.json();
              const allTimes = [];
              for (let hour = 9; hour < 17; hour++) {
                allTimes.push(`${hour.toString().padStart(2, '0')}:00`);
                allTimes.push(`${hour.toString().padStart(2, '0')}:30`);
              }
              const available = allTimes.filter(time => !bookedTimes.includes(time));
              setAvailableTimes(available);

            } catch (error) {
              console.error('Error al cargar disponibilidad:', error);
              setAvailableTimes([]); 
            } finally {
              setLoadingTimes(false);
            }
          };
          fetchAvailability();
        } else {
          setAvailableTimes([]); 
        }
      }, [formData.reservation_date]);


      const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
          ...formData,
          [name]: value,
          ...(name === 'reservation_date' && { reservation_time: '' })
        });
      };

      const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        try {
          const response = await fetch('http://localhost:4000/api/reservations', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData),
          });
          const result = await response.json();
          if (!response.ok) throw new Error(result.message || 'Error al crear la reserva');
          setMessage('¡Reserva creada con éxito!');
          setFormData({
            customer_name: '', customer_email: '', service_id: '',
            reservation_date: '', reservation_time: '', notes: ''
          });
        } catch (error) {
          setMessage(`Error: ${error.message}`);
        }
      };

      return (
        <div>
          <h2 className="mb-4">Crear Nueva Reserva</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="customer_name" className="form-label">Nombre Completo</label>
              <input type="text" className="form-control" id="customer_name" name="customer_name" value={formData.customer_name} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label htmlFor="customer_email" className="form-label">Correo Electrónico</label>
              <input type="email" className="form-control" id="customer_email" name="customer_email" value={formData.customer_email} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label htmlFor="service_id" className="form-label">Servicio</label>
              <select className="form-select" id="service_id" name="service_id" value={formData.service_id} onChange={handleChange} required>
                <option value="">Seleccione un servicio</option>
                {services.map(service => (
                  <option key={service.id} value={service.id}>{service.name}</option>
                ))}
              </select>
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="reservation_date" className="form-label">Fecha</label>
                <input type="date" className="form-control" id="reservation_date" name="reservation_date" value={formData.reservation_date} onChange={handleChange} required />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="reservation_time" className="form-label">Hora</label>
                <select className="form-select" id="reservation_time" name="reservation_time" value={formData.reservation_time} onChange={handleChange} required disabled={!formData.reservation_date || loadingTimes}>
                  <option value="">{loadingTimes ? 'Cargando...' : 'Seleccione una hora'}</option>
                  {availableTimes.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="notes" className="form-label">Notas Adicionales</label>
              <textarea className="form-control" id="notes" name="notes" rows="3" value={formData.notes} onChange={handleChange}></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Confirmar Reserva</button>
          </form>
          {message && <div className="alert alert-info mt-3">{message}</div>}
        </div>
      );
    }

    export default ReservationPage;
    