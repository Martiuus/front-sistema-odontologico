    import React, { useState, useEffect } from 'react';
    import { Link } from 'react-router-dom';
    import ServiceCard from '../components/ServiceCard';

    function HomePage() {
      const [featuredServices, setFeaturedServices] = useState([]);
      const [loading, setLoading] = useState(true);

      useEffect(() => {
        const fetchServices = async () => {
          try {
            const response = await fetch('http://localhost:4000/api/services');
            if (!response.ok) throw new Error('Error al cargar servicios');
            const data = await response.json();
            setFeaturedServices(data.slice(0, 3));
          } catch (error) {
            console.error(error);
          } finally {
            setLoading(false);
          }
        };
        fetchServices();
      }, []);

      return (
        <div>
          <div className="p-5 mb-4 bg-light rounded-3 text-center">
            <div className="container-fluid py-5">
              <h1 className="display-5 fw-bold">Tu Sonrisa, Nuestra Pasión</h1>
              <p className="fs-4">
                Ofrecemos servicios odontológicos de la más alta calidad con tecnología de punta.
                Agenda tu cita con nosotros y da el primer paso hacia una salud dental perfecta.
              </p>
              <Link to="/new-reservation" className="btn btn-primary btn-lg">
                Reserva tu Cita
              </Link>
            </div>
          </div>
          <div className="container">
            <h2 className="text-center mb-4">Servicios Destacados</h2>
            {loading ? (
              <p>Cargando...</p>
            ) : (
              <div className="row">
                {featuredServices.map(service => (
                  <div className="col-md-4" key={service.id}>
                    <ServiceCard service={service} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    }

    export default HomePage;
    