import React, { useState } from "react";
function TrafficLight() {

    const [colorActivo, setColorActivo] = useState("red");

    return (
        <div className="d-flex justify-content-center mt-5">
            <div className="bg-dark p-4 rounded-3" style={{ width: "110px" }}>
                
                <div onClick={() => setColorActivo("red")}
                    className={`luces bg-danger mb-3 mx-auto ${colorActivo === "red" ? "rojo-encendido" : ""}`}>
                </div>

                <div 
                    onClick={() => setColorActivo("yellow")}
                    className={`luces bg-warning mb-3 mx-auto ${colorActivo === "yellow" ? "amarillo-encendido" : ""}`}
                ></div>

                <div 
                    onClick={() => setColorActivo("green")}
                    className={`luces bg-success mx-auto ${colorActivo === "green" ? "verde-encendido" : ""}`}
                ></div>

            </div>
        </div>
    );
}
export default TrafficLight;