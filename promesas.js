function obtenerDatos(){

    return new Promise((resolve, reject) => {
    setTimeout(()=>{
        let exito = true;
        if(exito){
            resolve("Datos obtenidos corretamente");
        }else{
            reject("Ocurrio un error al obtener los datos")
        }
    },2000)

})
}
/*
obtenerDatos()
    .then(resultado =>{
        console.log("then:", resultado);
    })
    .catch(error => {
        console.error("catch: ", error)
    })

    .finally(() =>{
        console.log("finalizo la ejecucion")
    })*/

async function main(params) {
    try {
        let respuesta = await obtenerDatos();
        console.log(respuesta);    
    } catch (error) {
        console.error(error);
    }
}
main();