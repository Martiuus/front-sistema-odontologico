    import { Routes, Route, Navigate } from 'react-router-dom';
    import Navbar from './components/Navbar';
    import ProtectedRoute from './components/ProtectedRoute';
    import AdminLayout from './components/AdminLayout';
    import Footer from './components/Footer';
    import HomePage from './pages/HomePage';
    import ServicesPage from './pages/ServicesPage';
    import ReservationPage from './pages/ReservationPage';
    import LoginPage from './pages/LoginPage';
    import AboutPage from './pages/AboutPage';
    import ContactPage from './pages/ContactPage';

    import AdminReservationsPage from './pages/AdminReservationsPage';
    import AdminServicesPage from './pages/AdminServicesPage';

    function App() {
      return (
        <div className="d-flex flex-column min-vh-100">
          <Navbar />
          <main className="container flex-grow-1 py-4">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/new-reservation" element={<ReservationPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route 
                path="/admin" 
                element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}
              >
                <Route index element={<Navigate to="reservations" replace />} />
                <Route path="reservations" element={<AdminReservationsPage />} />
                <Route path="services" element={<AdminServicesPage />} />
              </Route>
            </Routes>
          </main>
          <Footer />
        </div>
      );
      
    }

    export default App;
    