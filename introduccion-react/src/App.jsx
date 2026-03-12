import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Select from "./components/Select";
import Boton from "./components/Boton";
import Cheke from "./components/Check";
import Radio from "./components/Radios";
import Waza from "./components/Alert";
import Card from "./components/Card";

function App() {
  return (
    <>
    <Boton 
       titulo="Boton 1"
       accion={() => {
          alert("Haz hecho click en el boton 1")
       }}
    />

    <Select
    />
    <Cheke 
    />
    <Radio
    />

    <Waza />

    <Card />
    </>
  )
}

export default App
