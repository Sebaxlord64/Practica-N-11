import React, { useState } from "react";
import { Entity } from "aframe-react";

interface HelloNameProps {
  name: string;
}

const HelloName: React.FC<HelloNameProps> = ({ name }) => {
  // Esto es para controlar si el texto se muestra o no ing
    const [showText, setShowText] = useState(false);

  return (
    <>
      <Entity
        geometry={{ primitive: "plane", height: 4, width: 4 }}
        material={{ src: "/Frutiger_aero1.jpg" }} 
        position={{ x: 0, y: 2, z: -3 }}
        events={{
          click: () => setShowText(!showText), // esto es para que al clickear se muestre/oculte el texto ing
        }}
      />
      {showText && (
        <Entity
          text={{
            value: `El Frutiger aero es una estetica visual, basada en la modernizacion que hubo en la epoca del 2000, sobre como las empresas nos vendian el futuro, compuesta por
            espacios amplios con campos verdes y cielos azules, convirtiendose en una de las esteticas mas tranquilizantes, dandonos nostalgia sobre el ${name}...`,
            align: "center",
            width: 6,
            color: "Black",
          }}
          position={{ x: 0, y: 1, z: -3 }}
        />
      )}
    </>
  );
};

export default HelloName;
