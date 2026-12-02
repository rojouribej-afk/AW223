/*  */
import Estudiante from "./Components/Estudiante";
import "./App.css";
import {useState} from "react";
import {useEffect} from "react";
import {obtenerEstudiantes, agregarEstudiante, eliminarEstudiantes} from "./services/estudianteService.js";

//Manejador de carga de usuarios
export default function App(){

  const [estudiantes, setEstudiantes] = useState([]);
  const [nombre, setNombre] = useState("");
  const[carrera, setCarrera] = useState("");
  
  const cargarEstudiantes = async()=>{
    try{
      const datos= await obtenerEstudiantes();
      setEstudiantes(datos);
    } catch(error){
      console.error(error);
    }
  };
useEffect(()=>{cargarEstudiantes()},[] )

//Manejador del envio del formulario

const handleAgregar= async(e)=>{
  e.preventDefault();

  if(!nombre.trim() || !carrera.trim()){
    alert("Completa nombre y carrera");
    return;
  }
  try{
    await agregarEstudiante(nombre, carrera);
    setNombre("");
    setCarrera("");
    cargarEstudiantes();
  }
  catch(error){
    console.error(error);
  }
};


//Manejador de eliminacion de estudiante
const handleEliminar= async(estudiante)=>{
    const confirmar= window.confirm(`¿Esta seguro de eliminar a ${estudiante.nombre}?`);
    if(!confirmar) return;
    try{
      await eliminarEstudiantes(estudiante.id);
      cargarEstudiantes();
    }
    catch(error){
      console.error(error);
    }
  }


  return(

  <main className="contenedor">
    <h1>Listado de estudiantes</h1>
    <form onSubmit={handleAgregar}>
      <input type="text"
      placeholder="Escribe el nombre"
      value={nombre}
      onChange={(e)=>setNombre(e.target.value)}/>

      <input type="text"
      placeholder="Escribe la carrera"
      value={carrera}
      onChange={(e)=>setCarrera(e.target.value)}
      />
      <button type="submit">Agregar</button>
    </form>

  <h2> Estudiantes Registrados</h2>
  <ul>
    {estudiantes.map((estudiante)=>(

    <Estudiante
    key ={estudiante.id}
    estudiante={estudiante}
    onEliminar={handleEliminar}
    />
    ))
    }
  </ul>
  <p> Total de estudiantes: {estudiantes.length} </p>

  </main>
  );
}