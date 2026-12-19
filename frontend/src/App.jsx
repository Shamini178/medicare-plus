import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/home/Navbar';
import Homepage from './components/home/Homepage';
import Footer from './components/home/Footer';
import AuthPage from './features/auth/AuthPage';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
