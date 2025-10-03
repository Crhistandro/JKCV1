// Requerimientos.jsx
import React from "react";
import "./Requerimientos.css";
import imagen from "../../assets/logo/1.jpeg";

function Requerimientos() {
  return (
    <div className="requerimientos-page">
      <h1>INVNETORY JKC</h1>
      <p>
        {" "}
        <img src={imagen} alt="Logo de Inventori" />
      </p>
    </div>
  );
}

export default Requerimientos;
