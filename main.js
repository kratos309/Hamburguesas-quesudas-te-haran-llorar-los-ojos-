//ejercicio #1
// let num1 = parseFloat(prompt(" ingresa el primer numero "));
// let num2 = parseFloat(prompt(" ingresa el segundo numero "));
// let operacion;
// if(num1===num2){
//     operacion = num1 * num2;
// }
// else if(num1 > num2){
//     operacion = num1 - num2;
// }
// else{
//     operacion = num1 + num2;
// }
// alert(" El resultado es: " + operacion);
// ejercicio #2
// let num1 = parseFloat(prompt("ingrese el primer numero"));
// let num2 = parseFloat(prompt("ingrese el segundo numero"));
// let num3 = parseFloat(prompt("ingrese el tercer numero"));
// let res;
// let pos;
// if(num1 > num2 && num1 > num3){
//     res = num1;
//     pos = " primero ";
// }
// else if(num2 > num1 && num2 > num3){
//     res = num2;
//     pos = " segundo ";
// }
// else{
//     res = num3;
//     pos = "tercer";
// }
// alert("el numero mayor es: " + res +" \nel numero mayor fue el " + pos + " numero ingresado. " );
//ejercicio #3
// let horastrabajadas = parseFloat(prompt("ingrese la cantidad de horas trabajadas:"));
// let pagoxhora = parseFloat(prompt("ingrese el pago por hora:"));
// let pagonormal = 0;
// let pagodoble = 0;
// let pagotriple = 0;
// let horaextra = horastrabajadas - 40;
// if(horastrabajadas <= 40){
//     pagonormal = horastrabajadas * pagoxhora;
// }
// else{
//     pagonormal = 40 * pagoxhora;
// }
// if(horaextra <= 8){
//     pagodoble = horaextra * pagoxhora * 2;
// }
// else{
//     pagodoble = 8 * pagoxhora * 2;
//     let horatriple = horaextra - 8
//     pagotriple = horatriple * pagoxhora * 3;
// }
// let totalpagar = pagonormal + pagodoble + pagotriple;
// alert("Pago por horas normales: $" + pagonormal.toFixed(2) +
//       "\nPago por horas extras al doble: $" + pagodoble.toFixed(2) +
//       "\nPago por horas extras al triple: $" + pagotriple.toFixed(2) +
//       "\nTOTAL a pagar: $" + totalpagar.toFixed(2))
//ejercicio # 4
// let salario = parseFloat(prompt("Ingrese el salario mensual del trabajador:"));
// let tiempo = parseFloat(prompt("Ingrese la antigüedad del trabajador en años:"));
// let porcentaje;
// if (tiempo < 1) {
//     porcentaje = 0.05;
// } else if (tiempo >= 1 && tiempo < 2) {
//     porcentaje = 0.07;
// } else if (tiempo >= 2 && tiempo < 5) {
//     porcentaje = 0.10;
// } else if (tiempo >= 5 && tiempo < 10) {
//     porcentaje = 0.15;
// } else { 
//     porcentaje = 0.20;
// }
// let utilidad = salario * porcentaje;
// alert("El trabajador recibirá $" + utilidad.toFixed(2) + " de utilidad anual.");
//ejercicio #5
// let totalCompra = parseFloat(prompt("Ingrese el valor total de la compra:"));
// let colorBolita = prompt("Ingrese el color de la bolita (blanca, verde, amarilla, azul, roja):").toLowerCase();
// let porcentajeDescuento = 0;
// if (colorBolita === "verde") {
//     porcentajeDescuento = 0.10;
// } else if (colorBolita === "amarilla") {
//     porcentajeDescuento = 0.25;
// } else if (colorBolita === "azul") {
//     porcentajeDescuento = 0.50;
// } else if (colorBolita === "roja") {
//     porcentajeDescuento = 1.00;
// } else if (colorBolita === "blanca") {
//     porcentajeDescuento = 0;
// } else {
//     alert("Color de bolita no válido. Intente nuevamente.");
// }
// let descuento = totalCompra * porcentajeDescuento;
// let totalPagar = totalCompra - descuento;
// if (colorBolita === "blanca" || colorBolita === "verde" || colorBolita === "amarilla" || colorBolita === "azul" || colorBolita === "roja") {
//     alert("Color de bolita: " + colorBolita.charAt(0).toUpperCase() + colorBolita.slice(1) +
//         "\nDescuento aplicado: $" + descuento.toFixed(2) +
//         "\nTotal a pagar: $" + totalPagar.toFixed(2));
// }
const estudiantes = ["brayan","mateo","kevin","sofia"];
const estudiantesSabados = ()=>{
    return new Promise ((resolve, reject) => {
        const encontrado = estudiantesSabados.find(estudiantes=>estudiantes === "mateo")
        setTimeout( ()=>{
            if (encontrado) {
                resolve(`se encontro el usuario: ${encontrado}`);
            } else {
                reject("no se encontro el usuario");
            }
        },5000)
    })
 }
 new Promise().then(result=>console.log(result))
         .catch;(error=>console.error(error))
 const url =`https://jsonplaceholder.typicode.com/posts`;
 const getData = ()=>{
 fetch(url)
 .then(response=>response.json())
 .then(result=>console.log(result))
 .catch(error=>console.error(error))
}
getData();
//las funciones asincronas que hemos visto son:
//las promesas entre este el fetch
//los temporazidores como el setTimout,setInterval y
//ahora vamos a ver la asinc-await

//asyn significa asincrono y lleva siempre el await qie significa esperar
getDatos()
async function getDatos() {
   const response = await fetch(url);
   const result = await response.json();
   console.log(result); 
}

(async() =>{
  try {
     const response = await fetch(url);
     const result = await response.json();
    } catch (error) {
        throw new Error("no se puede hacer la peticion" + error);
    }
  
})();
