import React, { useState, useEffect } from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar({ isExpanded }) {
  // 1. Estado para Requerimientos (Nivel 0)
  const [isReqOpen, setIsReqOpen] = useState(true);

  // 2. CLAVE: Estado para el despliegue de Módulos (Nivel 1) - Almacena el ID único.
  const [openModuleId, setOpenModuleId] = useState(null);

  // Función para alternar la apertura de cualquier Módulo
  const toggleModule = (id) => {
    setOpenModuleId(openModuleId === id ? null : id);
  };

  // 3. LÓGICA DE REINICIO AL COLAPSAR (Cierra todo al reducir el ancho)
  useEffect(() => {
    if (!isExpanded) {
      setIsReqOpen(false);
      setOpenModuleId(null);
    }
  }, [isExpanded]);

  const sidebarClass = isExpanded ? "sidebar expanded" : "sidebar collapsed";

  // 4. Estructura de Módulos con IDs ÚNICOS (debes asegurarte de que tu lista sea idéntica a esta con los IDs)
  const links = [
    {
      text: "Requerimientos",
      to: "/requerimientos",
      id: "req",
      isDropdown: true,
      isOpen: isReqOpen,
      toggle: () => setIsReqOpen(!isReqOpen),
      children: [
        {
          text: "Módulo 1",
          id: "mod-1", // ⬅️ IMPORTANTE: ID único
          isDropdown: true,
          // Ya no usa isOpen ni toggle porque lo controla openModuleId/toggleModule
          children: [
            { to: "/requerimientos/modulos_uno/RFUno", text: "RF 1" },
            { to: "/requerimientos/modulos_uno/RFDos", text: "RF 2" },
            { to: "/requerimientos/modulos_uno/RFTres", text: "RF 3" },
            { to: "/requerimientos/modulos_uno/RFCuatro", text: "RF 4" },
            { to: "/requerimientos/modulos_uno/RFCinco", text: "RF 5" },
            { to: "/requerimientos/modulos_uno/RFSeis", text: "RF 6" },
            { to: "/requerimientos/modulos_uno/RFSiete", text: "RF 7" },
            { to: "/requerimientos/modulos_uno/RFOcho", text: "RF 8" },
            { to: "/requerimientos/modulos_uno/RFNueve", text: "RF 9" },
            { to: "/requerimientos/modulos_uno/RF10", text: "RF 10" },
          ],
        },
        // ⬅️ Replica esta estructura y añade los IDs ÚNICOS para los módulos 2 al 11
        {
          text: "Módulo 2",
          id: "mod-2",
          isDropdown: true,
          children: [
            { to: "/requerimientos/modulos_dos/RF11", text: "RF 11" },
            { to: "/requerimientos/modulos_dos/RF12", text: "RF 12" },
            { to: "/requerimientos/modulos_dos/RF13", text: "RF 13" },
            { to: "/requerimientos/modulos_dos/RF14", text: "RF 14" },
            { to: "/requerimientos/modulos_dos/RF15", text: "RF 15" },
            { to: "/requerimientos/modulos_dos/RF16", text: "RF 16" },
            { to: "/requerimientos/modulos_dos/RF17", text: "RF 17" },
            { to: "/requerimientos/modulos_dos/RF18", text: "RF 18" },
          ],
        },
        {
          text: "Módulo 3",
          id: "mod-3",
          isDropdown: true,
          children: [
            { to: "/requerimientos/modulos_tres/RF19", text: "RF 19 " },
            { to: "/requerimientos/modulos_tres/RF20", text: "RF 20 " },
            { to: "/requerimientos/modulos_tres/RF21", text: "RF 21 " },
            { to: "/requerimientos/modulos_tres/RF22", text: "RF 22 " },
            { to: "/requerimientos/modulos_tres/RF23", text: "RF 23 " },
            { to: "/requerimientos/modulos_tres/RF24", text: "RF 24 " },
            { to: "/requerimientos/modulos_tres/RF25", text: "RF 25 " },
            { to: "/requerimientos/modulos_tres/RF26", text: "RF 26 " },
            { to: "/requerimientos/modulos_tres/RF27", text: "RF 27 " },
            { to: "/requerimientos/modulos_tres/RF28", text: "RF 28 " },
            { to: "/requerimientos/modulos_tres/RF29", text: "RF 29 " },
            { to: "/requerimientos/modulos_tres/RF30", text: "RF 30 " },
          ],
        },
        {
          text: "Módulo 4",
          id: "mod-4",
          isDropdown: true,
          children: [
            { to: "/requerimientos/modulos_cuatro/RF31", text: "RF 31 " },
            { to: "/requerimientos/modulos_cuatro/RF32", text: "RF 32 " },
            { to: "/requerimientos/modulos_cuatro/RF33", text: "RF 33 " },
            { to: "/requerimientos/modulos_cuatro/RF34", text: "RF 34 " },
            { to: "/requerimientos/modulos_cuatro/RF35", text: "RF 35 " },
          ],
        },
        {
          text: "Módulo 5",
          id: "mod-5",
          isDropdown: true,
          children: [
            { to: "/requerimientos/modulos_cinco/RF36", text: "RF 36 " },
            { to: "/requerimientos/modulos_cinco/RF37", text: "RF 37 " },
            { to: "/requerimientos/modulos_cinco/RF38", text: "RF 38 " },
            { to: "/requerimientos/modulos_cinco/RF39", text: "RF 39 " },
            { to: "/requerimientos/modulos_cinco/RF40", text: "RF 40 " },
          ],
        },
        {
          text: "Módulo 6",
          id: "mod-6",
          isDropdown: true,
          children: [
            { to: "/requerimientos/modulos_seis/RF41", text: "RF 41 " },
            { to: "/requerimientos/modulos_seis/RF42", text: "RF 42 " },
            { to: "/requerimientos/modulos_seis/RF43", text: "RF 43 " },
            { to: "/requerimientos/modulos_seis/RF44", text: "RF 44 " },
            { to: "/requerimientos/modulos_seis/RF45", text: "RF 45 " },
            { to: "/requerimientos/modulos_seis/RF46", text: "RF 46 " },
          ],
        },
        {
          text: "Módulo 7",
          id: "mod-7",
          isDropdown: true,
          children: [
            { to: "/requerimientos/modulos_siete/RF47", text: "RF 47" },
            { to: "/requerimientos/modulos_siete/RF48", text: "RF 48" },
            { to: "/requerimientos/modulos_siete/RF49", text: "RF 49" },
            { to: "/requerimientos/modulos_siete/RF50", text: "RF 50" },
            { to: "/requerimientos/modulos_siete/RF51", text: "RF 51" },
            { to: "/requerimientos/modulos_siete/RF52", text: "RF 52" },
          ],
        },
        {
          text: "Módulo 8",
          id: "mod-8",
          isDropdown: true,
          children: [
            { to: "/requerimientos/modulos_ocho/RF53", text: "RF 53 " },
            { to: "/requerimientos/modulos_ocho/RF54", text: "RF 54 " },
            { to: "/requerimientos/modulos_ocho/RF55", text: "RF 55 " },
            { to: "/requerimientos/modulos_ocho/RF56", text: "RF 56 " },
            { to: "/requerimientos/modulos_ocho/RF57", text: "RF 57 " },
            { to: "/requerimientos/modulos_ocho/RF58", text: "RF 58 " },
          ],
        },
        {
          text: "Módulo 9",
          id: "mod-9",
          isDropdown: true,
          children: [
            { to: "/requerimientos/modulos_nueve/RF59", text: "RF 59" },
            { to: "/requerimientos/modulos_nueve/RF60", text: "RF 60" },
            { to: "/requerimientos/modulos_nueve/RF61", text: "RF 61" },
          ],
        },
        {
          text: "Módulo 10",
          id: "mod-10",
          isDropdown: true,
          children: [
            { to: "/requerimientos/modulos_diez/RF62", text: "RF 62" },
            { to: "/requerimientos/modulos_diez/RF63", text: "RF 63" },
            { to: "/requerimientos/modulos_diez/RF64", text: "RF 64" },
            { to: "/requerimientos/modulos_diez/RF65", text: "RF 65" },
            { to: "/requerimientos/modulos_diez/RF66", text: "RF 66" },
          ],
        },
        {
          text: "Módulo 11 ",
          id: "mod-11",
          isDropdown: true,
          children: [
            { to: "/requerimientos/modulos_once/RF67", text: "RF 67" },
            { to: "/requerimientos/modulos_once/RF68", text: "RF 68" },
            { to: "/requerimientos/modulos_once/RF69", text: "RF 69" },
            { to: "/requerimientos/modulos_once/RF70", text: "RF 70" },
            { to: "/requerimientos/modulos_once/RF71", text: "RF 71" },
            { to: "/requerimientos/modulos_once/RF72", text: "RF 72" },
            { to: "/requerimientos/modulos_once/RF73", text: "RF 73" },
            { to: "/requerimientos/modulos_once/RF74", text: "RF 74" },
            { to: "/requerimientos/modulos_once/RF75", text: "RF 75" },
          ],
        },
      ],
    },
    {
      to: "/arquitectura",
      text: "Arquitectura",
    },
    { to: "/clase", text: "Clases" },
    { to: "/despliegue", text: "Despliegue" },
    { to: "/er", text: "ER" },
    { to: "/priorizacion", text: "Priorizacion" },
    { to: "/procesos", text: "Procesos" },
    { to: "/relaciones", text: "Relaciones" },
  ];

  // 5. Función de Renderizado Ajustada para la nueva lógica
  const renderLink = (link, level = 0) => {
    const isModule = level === 1 && link.isDropdown;
    const isCurrentOpen = isModule ? openModuleId === link.id : link.isOpen;

    return (
      <li key={link.id || link.text} className={`sidebar-item level-${level}`}>
        <div
          className={`link-wrapper ${link.isDropdown ? "has-dropdown" : ""}`}
        >
          {/* Enlace principal */}
          <Link
            to={link.to || "#"}
            className="sidebar-link"
            // Si es un MÓDULO, el click en el texto despliega, no navega
            onClick={
              isModule
                ? (e) => {
                    e.preventDefault();
                    toggleModule(link.id);
                  }
                : undefined
            }
          >
            <span className="sidebar-icon">{link.text.substring(0, 1)}</span>
            {isExpanded && <span className="sidebar-text">{link.text}</span>}
          </Link>

          {/* Botón de despliegue */}
          {link.isDropdown && isExpanded && (
            <button
              // Usa toggleModule para Módulos, y la función 'toggle' para Requerimientos
              onClick={isModule ? () => toggleModule(link.id) : link.toggle}
              className={`dropdown-toggle ${isCurrentOpen ? "open" : ""}`}
            >
              {isCurrentOpen ? "▲" : "▼"}
            </button>
          )}
        </div>

        {/* Renderizar Submenú si está abierto */}
        {link.children && isCurrentOpen && (
          <ul className="submenu">
            {link.children.map((child) => renderLink(child, level + 1))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <aside className={sidebarClass}>
      <ul>{links.map((link) => renderLink(link, 0))}</ul>
    </aside>
  );
}

export default Sidebar;
