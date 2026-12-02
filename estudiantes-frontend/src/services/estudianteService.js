
/* Aqui se manejan las peticiones */
/* Servidor o Backend */
const URL = "http://127.0.0.1:5000/"

/* servivio1 Peticion para consultas */
export const obtenerEstudiantes= async()=>{

    const respuesta= await fetch (`${URL}/consultarAlumno`);
    if(!respuesta.ok){
        throw new Error("No se contesto la consulta");
    }
    return await respuesta.json();

}

 //Servicio 2: Peticion para guardar Alumno

export const agregarEstudiante= async(nombre,carrera)=>{
    const formData = new FormData();
    formData.append("txtNombre", nombre);
    formData.append("txtCarrera", carrera);

    const respuesta= await fetch (`${URL}/guardarAlumno`, {
        method: "POST",
        body: formData
    });

        if(!respuesta.ok){
        throw new Error("No se contesto el insert");
    }
    return await respuesta.json();
}

//Servicio 3: Peticion para eliminar Alumno

export const eliminarEstudiantes= async(id)=>{
        const respuesta= await fetch (`${URL}/eliminarAlumno/${id}`, { method:"PUT"});
        
        if(!respuesta.ok){
        throw new Error("No se contesto el delete");
    }
    return await respuesta.json();


}