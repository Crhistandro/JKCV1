import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // ⬅️ CLAVE: Importamos useNavigate
import "./Navbar.css";
import imagen from "../assets/logo/1.jpeg";

// 1. ⬅️ TABLA DE MAPEO: Contiene todos los términos de búsqueda posibles y sus rutas
const ROUTE_MAP = {
  // Módulo 1 (RF 1-10)
  "RF 1": "/requerimientos/modulos_uno/RFUno",
  "RF 2": "/requerimientos/modulos_uno/RFDos",
  "RF 3": "/requerimientos/modulos_uno/RFTres",
  "RF 4": "/requerimientos/modulos_uno/RFCuatro",
  "RF 5": "/requerimientos/modulos_uno/RFCinco",
  "RF 6": "/requerimientos/modulos_uno/RFSeis",
  "RF 7": "/requerimientos/modulos_uno/RFSiete",
  "RF 8": "/requerimientos/modulos_uno/RFOcho",
  "RF 9": "/requerimientos/modulos_uno/RFNueve",
  "RF 10": "/requerimientos/modulos_uno/RF10", // ⬅️ NOTA: Corregí el nombre de la ruta a RF10

  // Módulo 2 (RF 11-18)
  "RF 11": "/requerimientos/modulos_dos/RF11",
  "RF 12": "/requerimientos/modulos_dos/RF12",
  "RF 13": "/requerimientos/modulos_dos/RF13",
  "RF 14": "/requerimientos/modulos_dos/RF14",
  "RF 15": "/requerimientos/modulos_dos/RF15",
  "RF 16": "/requerimientos/modulos_dos/RF16",
  "RF 17": "/requerimientos/modulos_dos/RF17",
  "RF 18": "/requerimientos/modulos_dos/RF18",

  // Módulo 3 (RF 19-30)
  "RF 19": "/requerimientos/modulos_tres/RF19",
  "RF 20": "/requerimientos/modulos_tres/RF20",
  "RF 21": "/requerimientos/modulos_tres/RF21",
  "RF 22": "/requerimientos/modulos_tres/RF22",
  "RF 23": "/requerimientos/modulos_tres/RF23",
  "RF 24": "/requerimientos/modulos_tres/RF24",
  "RF 25": "/requerimientos/modulos_tres/RF25",
  "RF 26": "/requerimientos/modulos_tres/RF26",
  "RF 27": "/requerimientos/modulos_tres/RF27",
  "RF 28": "/requerimientos/modulos_tres/RF28",
  "RF 29": "/requerimientos/modulos_tres/RF29",
  "RF 30": "/requerimientos/modulos_tres/RF30",

  // Módulo 4 (RF 31-35)
  "RF 31": "/requerimientos/modulos_cuatro/RF31",
  "RF 32": "/requerimientos/modulos_cuatro/RF32",
  "RF 33": "/requerimientos/modulos_cuatro/RF33",
  "RF 34": "/requerimientos/modulos_cuatro/RF34",
  "RF 35": "/requerimientos/modulos_cuatro/RF35",

  // Módulo 5 (RF 36-40)
  "RF 36": "/requerimientos/modulos_cinco/RF36",
  "RF 37": "/requerimientos/modulos_cinco/RF37",
  "RF 38": "/requerimientos/modulos_cinco/RF38",
  "RF 39": "/requerimientos/modulos_cinco/RF39",
  "RF 40": "/requerimientos/modulos_cinco/RF40",

  // Módulo 6 (RF 41-46)
  "RF 41": "/requerimientos/modulos_seis/RF41",
  "RF 42": "/requerimientos/modulos_seis/RF42",
  "RF 43": "/requerimientos/modulos_seis/RF43",
  "RF 44": "/requerimientos/modulos_seis/RF44",
  "RF 45": "/requerimientos/modulos_seis/RF45",
  "RF 46": "/requerimientos/modulos_seis/RF46",

  // Módulo 7 (RF 47-52)
  "RF 47": "/requerimientos/modulos_siete/RF47",
  "RF 48": "/requerimientos/modulos_siete/RF48",
  "RF 49": "/requerimientos/modulos_siete/RF49",
  "RF 50": "/requerimientos/modulos_siete/RF50",
  "RF 51": "/requerimientos/modulos_siete/RF51",
  "RF 52": "/requerimientos/modulos_siete/RF52",

  // Módulo 8 (RF 53-58)
  "RF 53": "/requerimientos/modulos_ocho/RF53",
  "RF 54": "/requerimientos/modulos_ocho/RF54",
  "RF 55": "/requerimientos/modulos_ocho/RF55",
  "RF 56": "/requerimientos/modulos_ocho/RF56",
  "RF 57": "/requerimientos/modulos_ocho/RF57",
  "RF 58": "/requerimientos/modulos_ocho/RF58",

  // Módulo 9 (RF 59-61)
  "RF 59": "/requerimientos/modulos_nueve/RF59",
  "RF 60": "/requerimientos/modulos_nueve/RF60",
  "RF 61": "/requerimientos/modulos_nueve/RF61",

  // Módulo 10 (RF 62-66)
  "RF 62": "/requerimientos/modulos_diez/RF62",
  "RF 63": "/requerimientos/modulos_diez/RF63",
  "RF 64": "/requerimientos/modulos_diez/RF64",
  "RF 65": "/requerimientos/modulos_diez/RF65",
  "RF 66": "/requerimientos/modulos_diez/RF66",

  // Módulo 11 (RF 67-75)
  "RF 67": "/requerimientos/modulos_once/RF67",
  "RF 68": "/requerimientos/modulos_once/RF68",
  "RF 69": "/requerimientos/modulos_once/RF69",
  "RF 70": "/requerimientos/modulos_once/RF70",
  "RF 71": "/requerimientos/modulos_once/RF71",
  "RF 72": "/requerimientos/modulos_once/RF72",
  "RF 73": "/requerimientos/modulos_once/RF73",
  "RF 74": "/requerimientos/modulos_once/RF74",
  "RF 75": "/requerimientos/modulos_once/RF75",

  // Enlaces principales (Opcional, pero útil)
  REQUERIMIENTOS: "/requerimientos",
  ARQUITECTURA: "/arquitectura",
  CLASES: "/clase",
  DESPLIEGUE: "/despliegue",
  ER: "/er",
};

function Navbar({ toggleSidebar }) {
  const [busqueda, setBusqueda] = useState("");
  const navigate = useNavigate(); // ⬅️ CLAVE: Inicializar el hook

  const handleBusqueda = (e) => {
    setBusqueda(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 2. ⬅️ LÓGICA DE BÚSQUEDA Y REDIRECCIÓN
    // Normalizar el término de búsqueda (mayúsculas y quitar espacios extra)
    const searchTerm = busqueda.toUpperCase().trim();

    // Buscar la ruta que coincide
    const targetRoute = ROUTE_MAP[searchTerm];

    if (targetRoute) {
      navigate(targetRoute);
      setBusqueda(""); // Limpiar la barra
    } else {
      // Usar un alert o un toast para notificar que no se encontró
      alert(
        `No se encontró una página para el término exacto: "${busqueda}". Intente con el formato "RF XX" o "ER".`
      );
    }
  };

  return (
    <nav>
      <div className="navbar-left-section">
        <button onClick={toggleSidebar} className="menu-toggle-button">
          ☰
        </button>
        <div className="logo">
          <img src={imagen} alt="Logo de Inventori" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="Buscar (ej: RF 3 / RF 75)"
          value={busqueda}
          onChange={handleBusqueda}
        />
        <button type="submit">🔍</button>
      </form>
      <ul>
        <li>
          <Link to="/">Inicio</Link>
        </li>
        <li>
          <Link to="/contacto">Contacto</Link>
        </li>
        <li>
          <Link to="/login">Login</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
