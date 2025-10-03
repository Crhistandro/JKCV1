import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import Inicio from "./pages/inicio/Inicio";
import Contacto from "./pages/contacto/Contacto";
import Login from "./pages/login/Login";
import Requerimientos from "./pages/requerimientos/Requerimientos";
import Arquitectura from "./pages/arquitectura/Arquitectura";
import Clase from "./pages/clase/Clase";
import Despliegue from "./pages/despliegue/Despliegue";
import ER from "./pages/er/ER";
import Priorizacion from "./pages/priorizacion/Priorizacion";
import Procesos from "./pages/procesos/Procesos";
import Relaciones from "./pages/relaciones/Relaciones";

//////////////////////////modulo 1/////////////////////////////////////////
import RFUno from "./pages/requerimientos/modulos_uno/RFUno";
import RFDos from "./pages/requerimientos/modulos_uno/RFDos";
import RFTres from "./pages/requerimientos/modulos_uno/RFTres";
import RFCuatro from "./pages/requerimientos/modulos_uno/RFCuatro";
import RFCinco from "./pages/requerimientos/modulos_uno/RFCinco";
import RFSeis from "./pages/requerimientos/modulos_uno/RFSeis";
import RFSiete from "./pages/requerimientos/modulos_uno/RFSiete";
import RFOcho from "./pages/requerimientos/modulos_uno/RFOcho";
import RFNueve from "./pages/requerimientos/modulos_uno/RFNueve";
import RF10 from "./pages/requerimientos/modulos_uno/RF10";

///////////////////////////modulo 2//////////////////////////////////////
import RF11 from "./pages/requerimientos/modulos_dos/RF11";
import RF12 from "./pages/requerimientos/modulos_dos/RF12";
import RF13 from "./pages/requerimientos/modulos_dos/RF13";
import RF14 from "./pages/requerimientos/modulos_dos/RF14";
import RF15 from "./pages/requerimientos/modulos_dos/RF15";
import RF16 from "./pages/requerimientos/modulos_dos/RF16";
import RF17 from "./pages/requerimientos/modulos_dos/RF17";
import RF18 from "./pages/requerimientos/modulos_dos/RF18";

///////////////////////////modulo 3//////////////////////////////////////
import RF19 from "./pages/requerimientos/modulos_tres/RF19";
import RF20 from "./pages/requerimientos/modulos_tres/RF20";
import RF21 from "./pages/requerimientos/modulos_tres/RF21";
import RF22 from "./pages/requerimientos/modulos_tres/RF22";
import RF23 from "./pages/requerimientos/modulos_tres/RF23";
import RF24 from "./pages/requerimientos/modulos_tres/RF24";
import RF25 from "./pages/requerimientos/modulos_tres/RF25";
import RF26 from "./pages/requerimientos/modulos_tres/RF26";
import RF27 from "./pages/requerimientos/modulos_tres/RF27";
import RF28 from "./pages/requerimientos/modulos_tres/RF28";
import RF29 from "./pages/requerimientos/modulos_tres/RF29";
import RF30 from "./pages/requerimientos/modulos_tres/RF30";

///////////////////////////modulo 4//////////////////////////////////////
import RF31 from "./pages/requerimientos/modulos_cuatro/RF31";
import RF32 from "./pages/requerimientos/modulos_cuatro/RF32";
import RF33 from "./pages/requerimientos/modulos_cuatro/RF33";
import RF34 from "./pages/requerimientos/modulos_cuatro/RF34";
import RF35 from "./pages/requerimientos/modulos_cuatro/RF35";

///////////////////////////modulo 5//////////////////////////////////////
import RF36 from "./pages/requerimientos/modulos_cinco/RF36";
import RF37 from "./pages/requerimientos/modulos_cinco/RF37";
import RF38 from "./pages/requerimientos/modulos_cinco/RF38";
import RF39 from "./pages/requerimientos/modulos_cinco/RF39";
import RF40 from "./pages/requerimientos/modulos_cinco/RF40";

///////////////////////////modulo 6//////////////////////////////////////
import RF41 from "./pages/requerimientos/modulos_seis/RF41";
import RF42 from "./pages/requerimientos/modulos_seis/RF42";
import RF43 from "./pages/requerimientos/modulos_seis/RF43";
import RF44 from "./pages/requerimientos/modulos_seis/RF44";
import RF45 from "./pages/requerimientos/modulos_seis/RF45";
import RF46 from "./pages/requerimientos/modulos_seis/RF46";

///////////////////////////modulo 7//////////////////////////////////////
import RF47 from "./pages/requerimientos/modulos_siete/RF47";
import RF48 from "./pages/requerimientos/modulos_siete/RF48";
import RF49 from "./pages/requerimientos/modulos_siete/RF49";
import RF50 from "./pages/requerimientos/modulos_siete/RF50";
import RF51 from "./pages/requerimientos/modulos_siete/RF51";
import RF52 from "./pages/requerimientos/modulos_siete/RF52";

///////////////////////////modulo 8//////////////////////////////////////
import RF53 from "./pages/requerimientos/modulos_ocho/RF53";
import RF54 from "./pages/requerimientos/modulos_ocho/RF54";
import RF55 from "./pages/requerimientos/modulos_ocho/RF55";
import RF56 from "./pages/requerimientos/modulos_ocho/RF56";
import RF57 from "./pages/requerimientos/modulos_ocho/RF57";
import RF58 from "./pages/requerimientos/modulos_ocho/RF58";

///////////////////////////modulo 9//////////////////////////////////////
import RF59 from "./pages/requerimientos/modulos_nueve/RF59";
import RF60 from "./pages/requerimientos/modulos_nueve/RF60";
import RF61 from "./pages/requerimientos/modulos_nueve/RF61";

///////////////////////////modulo 10//////////////////////////////////////
import RF62 from "./pages/requerimientos/modulos_diez/RF62";
import RF63 from "./pages/requerimientos/modulos_diez/RF63";
import RF64 from "./pages/requerimientos/modulos_diez/RF64";
import RF65 from "./pages/requerimientos/modulos_diez/RF65";
import RF66 from "./pages/requerimientos/modulos_diez/RF66";

///////////////////////////modulo 11//////////////////////////////////////
import RF67 from "./pages/requerimientos/modulos_once/RF67";
import RF68 from "./pages/requerimientos/modulos_once/RF68";
import RF69 from "./pages/requerimientos/modulos_once/RF69";
import RF70 from "./pages/requerimientos/modulos_once/RF70";
import RF71 from "./pages/requerimientos/modulos_once/RF71";
import RF72 from "./pages/requerimientos/modulos_once/RF72";
import RF73 from "./pages/requerimientos/modulos_once/RF73";
import RF74 from "./pages/requerimientos/modulos_once/RF74";
import RF75 from "./pages/requerimientos/modulos_once/RF75";

//funcion principla

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

function Layout() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  // ⬅️ LÓGICA DE CONTROL: Estado para Sidebar Expandido
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const toggleSidebar = () => {
    setIsSidebarExpanded(!isSidebarExpanded);
  };

  // ⬅️ CLASE CONDICIONAL PARA EL CONTENIDO (Protege el Login)
  const contentClass = !isLoginPage
    ? isSidebarExpanded
      ? "content-with-sidebar expanded"
      : "content-with-sidebar collapsed"
    : "content-full-width"; // Clase neutra para Login

  return (
    <div className="app-container">
      {!isLoginPage && <Navbar toggleSidebar={toggleSidebar} />}{" "}
      {/* Pasa la función */}
      {!isLoginPage && <Sidebar isExpanded={isSidebarExpanded} />}{" "}
      {/* Pasa el estado */}
      <main className="app-main-content">
        {" "}
        {/* <-- Clase nueva para el main */}
        <div className={contentClass}>
          <Routes className="app-main-content">
            <Route path="/" element={<Inicio />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/login" element={<Login />} />
            <Route path="/requerimientos" element={<Requerimientos />} />
            <Route path="/arquitectura" element={<Arquitectura />} />
            <Route path="/clase" element={<Clase />} />
            <Route path="/despliegue" element={<Despliegue />} />
            <Route path="/er" element={<ER />} />
            <Route path="/priorizacion" element={<Priorizacion />} />
            <Route path="/procesos" element={<Procesos />} />
            <Route path="/relaciones" element={<Relaciones />} />
            {/* //////import Arquitectura from "./pages/diagramas/Arquitectura";////////////import RFUno from "./pages/requerimientos/modulos_uno/RFUno"; */}
            <Route
              path="/requerimientos/modulos_uno/RFUno"
              element={<RFUno />}
            />
            <Route
              path="/requerimientos/modulos_uno/RFDos"
              element={<RFDos />}
            />
            <Route
              path="/requerimientos/modulos_uno/RFTres"
              element={<RFTres />}
            />
            <Route
              path="/requerimientos/modulos_uno/RFCuatro"
              element={<RFCuatro />}
            />
            <Route
              path="/requerimientos/modulos_uno/RFCinco"
              element={<RFCinco />}
            />
            <Route
              path="/requerimientos/modulos_uno/RFSeis"
              element={<RFSeis />}
            />
            <Route
              path="/requerimientos/modulos_uno/RFSiete"
              element={<RFSiete />}
            />
            <Route
              path="/requerimientos/modulos_uno/RFOcho"
              element={<RFOcho />}
            />
            <Route
              path="/requerimientos/modulos_uno/RFNueve"
              element={<RFNueve />}
            />
            <Route path="/requerimientos/modulos_uno/RF10" element={<RF10 />} />
            {/* //////////////////////modulo 2///////////////////////////// */}
            <Route path="/requerimientos/modulos_dos/RF11" element={<RF11 />} />
            <Route path="/requerimientos/modulos_dos/RF12" element={<RF12 />} />
            <Route path="/requerimientos/modulos_dos/RF13" element={<RF13 />} />
            <Route path="/requerimientos/modulos_dos/RF14" element={<RF14 />} />
            <Route path="/requerimientos/modulos_dos/RF15" element={<RF15 />} />
            <Route path="/requerimientos/modulos_dos/RF16" element={<RF16 />} />
            <Route path="/requerimientos/modulos_dos/RF17" element={<RF17 />} />
            <Route path="/requerimientos/modulos_dos/RF18" element={<RF18 />} />
            {/* //////////////////////modulo 3///////////////////////////// */}
            <Route
              path="/requerimientos/modulos_tres/RF19"
              element={<RF19 />}
            />
            <Route
              path="/requerimientos/modulos_tres/RF20"
              element={<RF20 />}
            />
            <Route
              path="/requerimientos/modulos_tres/RF21"
              element={<RF21 />}
            />
            <Route
              path="/requerimientos/modulos_tres/RF22"
              element={<RF22 />}
            />
            <Route
              path="/requerimientos/modulos_tres/RF23"
              element={<RF23 />}
            />
            <Route
              path="/requerimientos/modulos_tres/RF24"
              element={<RF24 />}
            />
            <Route
              path="/requerimientos/modulos_tres/RF25"
              element={<RF25 />}
            />
            <Route
              path="/requerimientos/modulos_tres/RF26"
              element={<RF26 />}
            />
            <Route
              path="/requerimientos/modulos_tres/RF27"
              element={<RF27 />}
            />
            <Route
              path="/requerimientos/modulos_tres/RF28"
              element={<RF28 />}
            />
            <Route
              path="/requerimientos/modulos_tres/RF29"
              element={<RF29 />}
            />
            <Route
              path="/requerimientos/modulos_tres/RF30"
              element={<RF30 />}
            />
            {/* //////////////////////modulo 4///////////////////////////// */}
            <Route
              path="/requerimientos/modulos_cuatro/RF31"
              element={<RF31 />}
            />
            <Route
              path="/requerimientos/modulos_cuatro/RF32"
              element={<RF32 />}
            />
            <Route
              path="/requerimientos/modulos_cuatro/RF33"
              element={<RF33 />}
            />
            <Route
              path="/requerimientos/modulos_cuatro/RF34"
              element={<RF34 />}
            />
            <Route
              path="/requerimientos/modulos_cuatro/RF35"
              element={<RF35 />}
            />
            {/* //////////////////////modulo 5///////////////////////////// */}
            <Route
              path="/requerimientos/modulos_cinco/RF36"
              element={<RF36 />}
            />
            <Route
              path="/requerimientos/modulos_cinco/RF37"
              element={<RF37 />}
            />
            <Route
              path="/requerimientos/modulos_cinco/RF38"
              element={<RF38 />}
            />
            <Route
              path="/requerimientos/modulos_cinco/RF39"
              element={<RF39 />}
            />
            <Route
              path="/requerimientos/modulos_cinco/RF40"
              element={<RF40 />}
            />
            {/* //////////////////////modulo 6///////////////////////////// */}
            <Route
              path="/requerimientos/modulos_seis/RF41"
              element={<RF41 />}
            />
            <Route
              path="/requerimientos/modulos_seis/RF42"
              element={<RF42 />}
            />
            <Route
              path="/requerimientos/modulos_seis/RF43"
              element={<RF43 />}
            />
            <Route
              path="/requerimientos/modulos_seis/RF44"
              element={<RF44 />}
            />
            <Route
              path="/requerimientos/modulos_seis/RF45"
              element={<RF45 />}
            />
            <Route
              path="/requerimientos/modulos_seis/RF46"
              element={<RF46 />}
            />
            {/* //////////////////////modulo 2///////////////////////////// */}
            <Route
              path="/requerimientos/modulos_siete/RF47"
              element={<RF47 />}
            />
            <Route
              path="/requerimientos/modulos_siete/RF48"
              element={<RF48 />}
            />
            <Route
              path="/requerimientos/modulos_siete/RF49"
              element={<RF49 />}
            />
            <Route
              path="/requerimientos/modulos_siete/RF50"
              element={<RF50 />}
            />
            <Route
              path="/requerimientos/modulos_siete/RF51"
              element={<RF51 />}
            />
            <Route
              path="/requerimientos/modulos_siete/RF52"
              element={<RF52 />}
            />

            {/* //////////////////////modulo 8///////////////////////////// */}
            <Route
              path="/requerimientos/modulos_ocho/RF53"
              element={<RF53 />}
            />
            <Route
              path="/requerimientos/modulos_ocho/RF54"
              element={<RF54 />}
            />
            <Route
              path="/requerimientos/modulos_ocho/RF55"
              element={<RF55 />}
            />
            <Route
              path="/requerimientos/modulos_ocho/RF56"
              element={<RF56 />}
            />
            <Route
              path="/requerimientos/modulos_ocho/RF57"
              element={<RF57 />}
            />
            <Route
              path="/requerimientos/modulos_ocho/RF58"
              element={<RF58 />}
            />

            {/* //////////////////////modulo 9///////////////////////////// */}
            <Route
              path="/requerimientos/modulos_nueve/RF59"
              element={<RF59 />}
            />
            <Route
              path="/requerimientos/modulos_nueve/RF60"
              element={<RF60 />}
            />
            <Route
              path="/requerimientos/modulos_nueve/RF61"
              element={<RF61 />}
            />

            {/* //////////////////////modulo 10///////////////////////////// */}
            <Route
              path="/requerimientos/modulos_diez/RF62"
              element={<RF62 />}
            />
            <Route
              path="/requerimientos/modulos_diez/RF63"
              element={<RF63 />}
            />
            <Route
              path="/requerimientos/modulos_diez/RF64"
              element={<RF64 />}
            />
            <Route
              path="/requerimientos/modulos_diez/RF65"
              element={<RF65 />}
            />
            <Route
              path="/requerimientos/modulos_diez/RF66"
              element={<RF66 />}
            />

            {/* //////////////////////modulo 11///////////////////////////// */}
            <Route
              path="/requerimientos/modulos_once/RF67"
              element={<RF67 />}
            />
            <Route
              path="/requerimientos/modulos_once/RF68"
              element={<RF68 />}
            />
            <Route
              path="/requerimientos/modulos_once/RF69"
              element={<RF69 />}
            />
            <Route
              path="/requerimientos/modulos_once/RF70"
              element={<RF70 />}
            />
            <Route
              path="/requerimientos/modulos_once/RF71"
              element={<RF71 />}
            />
            <Route
              path="/requerimientos/modulos_once/RF72"
              element={<RF72 />}
            />
            <Route
              path="/requerimientos/modulos_once/RF73"
              element={<RF73 />}
            />
            <Route
              path="/requerimientos/modulos_once/RF74"
              element={<RF74 />}
            />
            <Route
              path="/requerimientos/modulos_once/RF75"
              element={<RF75 />}
            />
          </Routes>
        </div>
      </main>
      {!isLoginPage && <Footer />}
    </div>
  );
}

export default App;
