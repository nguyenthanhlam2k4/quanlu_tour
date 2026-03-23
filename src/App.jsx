import './index.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { Navbar } from './components/Navbar';
import { db } from './services/firebase';
import { Home } from './pages/Home';
import { Dashboard } from './admin/Dashboard';

function App() {
  return (
    <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/home" element={<Home db={db}/>} />
      </Routes>
  )
}

export default App
