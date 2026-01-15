import { useState } from 'react'
import './App.css'
import { useRef } from 'react'

function App() {
  const PesosRef = useRef();
  const DolaresRef = useRef();

  const convertirPesosADolares = () => {
    const tasaDeCambio = 1500; 
    DolaresRef.current.innerText = "Dólares: " + (PesosRef.current.value / tasaDeCambio).toFixed(2) + " USD";
  }


  return (
    <div>
      <h1>Convertidor de Moneda</h1>
      <input ref={PesosRef} placeholder="Ingrese cantidad en Pesos" />
      <button onClick={convertirPesosADolares}> Convertir a Dólares </button>
      <h2 ref={DolaresRef}>Dólares: </h2>
    </div>
  )

}

export default App
