    function ContactPage() {
    return (
        <div className="container py-5">
            <h2 className="text-center mb-5">Ponte en Contacto con Nosotros</h2>
            <div className="row">
            <div className="col-md-6 mb-4">
                <h4>Información de Contacto</h4>
                <ul className="list-unstyled">
                <li className="mb-2">
                    <strong>Dirección:</strong> Av. Siempre Viva 123, Lima, Perú
                </li>
                <li className="mb-2">
                    <strong>Teléfono:</strong> +51 987 654 321
                </li>
                <li className="mb-2">
                    <strong>Email:</strong> contacto@clinicadental.com
                </li>
                </ul>
                <h4 className="mt-4">Horario de Atención</h4>
                <ul className="list-unstyled">
                <li>Lunes a Viernes: 9:00 AM - 7:00 PM</li>
                <li>Sábados: 9:00 AM - 1:00 PM</li>
                </ul>
            </div>
            <div className="col-md-6">
                <h4>Envíanos un Mensaje</h4>
                <form>
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Tu Nombre</label>
                    <input type="text" className="form-control" id="name" />
                </div>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Tu Email</label>
                    <input type="email" className="form-control" id="email" />
                </div>
                <div className="mb-3">
                    <label htmlFor="message" className="form-label">Mensaje</label>
                    <textarea className="form-control" id="message" rows="4"></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Enviar Mensaje</button>
                </form>
            </div>
            </div>
        </div>
    );
}

    export default ContactPage;