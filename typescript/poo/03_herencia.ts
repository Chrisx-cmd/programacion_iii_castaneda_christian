class RobotGuerrero{
    constructor(
        public nombre: string,
        protected energia: number
    ){

    }
    obtenerEnergia(): number{
        return this.energia;
    }
    recargar(cantidad: number=2000): void{
        if(!Number.isFinite(cantidad) || cantidad<=0){
            throw new Error("Recarga invalida");
        }
        this.energia+= cantidad;
    }
    consumirEnergia(cantidad: number=2000): void{
        if(!Number.isFinite(cantidad) || cantidad<=0){
            throw new Error("Consumo invalido");
        }
        this.energia-= cantidad;
    }
}

class MazingerZ extends RobotGuerrero{
    constructor(energia: number){
        super("Mazinger Z", energia);
    }
    fuegoDePecho(): number{
        const consumo = 3200;
        this.consumirEnergia(consumo);
        return 8000;
    }
    rayoFotico(): number{
        this.consumirEnergia(1000);
        return 4500;
    }
}

class AfroditaA extends RobotGuerrero{
    constructor(energia: number){
        super("Afrodita A", energia);
    }
    lanzarMisiles(): number{
        this.consumirEnergia(1500);
        return 8500;
    }
}

const mazinger = new MazingerZ(15000);
const afrodita = new AfroditaA(8000);
console.log(mazinger.fuegoDePecho());
console.log(afrodita.lanzarMisiles());