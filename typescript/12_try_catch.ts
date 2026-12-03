console.log("Iniciando sistema fotonico...");
try{
    const lectura =  '{"Energia": }';
    const datos = JSON.parse(lectura);
    console.log("Datos leidos correctamemte: ", datos);
} catch (error){
    console.error("Error al leer los datlos: ", error);
} finally {
    console.log(" Finalizando sistema fotonico...");
}
console.log("Sistema fotonico finalizado"); 

function calcularEnergiaRestante(energia: number, consumo: number, reserva: number): number{
    if (consumo > energia){
        throw new Error("El consumo  no puede ser mayor que la energia disponible");
    }
    return energia - consumo - reserva;
}

try{
    const energiaRestante = calcularEnergiaRestante(7000, 13000, 1000);
    console.log("Energia restante" + energiaRestante + "kWh");
} catch (error){
    console.error("Error al caluclar la energia restante: ", error);
}