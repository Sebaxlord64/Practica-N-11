import React from "react";
import "aframe";
import { Entity, Scene } from "aframe-react";
import HelloName from "./components/HelloName";

const App: React.FC = () => {
  return (
    <Scene>
      <Entity
        primitive="a-sky"
        src="/kris-guico-rsB-he-ye7w-unsplash.jpg"
        rotation="0 -90 0"
      />

      <Entity primitive="a-camera" position="0 1.6 0">
        <Entity primitive="a-cursor" />
      </Entity>

      <HelloName name="futuro prometido" />
    </Scene>
  );
};

export default App;
