import { useState } from "react";

export default function App() {
  const [message, setMessage] = useState("Olá, Mundo");

  const [contador, setContador] = useState(0);
  return (
    <div>
      <h1>{message}</h1>
      <button onClick={()=>{
        setMessage("Fui Clicado!");
      }}>Mudar texto</button>

      <h2>{contador}</h2>  
      <button onClick={()=>{
        setContador(contador+2);
      }}>count</button>    
    </div>
  );
}