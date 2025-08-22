    import React, { useState, useEffect } from 'react';
    import ServiceCard from '../components/ServiceCard';
    
    function ServicesPage() {
      const [services, setServices] = useState([]);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState(null);
    
      useEffect(() => {
        const fetchServices = async () => {
          try {
            const response = await fetch('http://localhost:4000/api/services');
            if (!response.ok) {
              throw new Error('La respuesta de la red no fue satisfactoria');
            }
            const data = await response.json();
            setServices(data); 
          } catch (error) {
            setError(error.message); 
          } finally {
            setLoading(false); 
          }
        };
    
        fetchServices(); 
      }, []); 
    
      if (loading) {
        return <p>Cargando servicios...</p>;
      }
    
      if (error) {
        return <p>Error: {error}</p>;
      }
    
      return (
        <div>
          <h2 className="mb-4">Nuestros Servicios</h2>
          {services.length > 0 ? (
            services.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))
          ) : (
            <p>No hay servicios disponibles en este momento.</p>
          )}
        </div>
      );
    }
    
    export default ServicesPage;
    