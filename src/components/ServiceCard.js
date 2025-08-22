    function ServiceCard({ service }) {
      return (
        <div className="card mb-3">
          <div className="card-body">
            <h5 className="card-title">{service.name}</h5>
            <p className="card-text">{service.description}</p>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <strong>Precio:</strong> S/ {parseFloat(service.price).toFixed(2)}
              </li>
              <li className="list-group-item">
                <strong>Duración:</strong> {service.duration_minutes} minutos
              </li>
            </ul>
          </div>
        </div>
      );
    }
    
    export default ServiceCard;
    