const prompt = require('prompt-sync')();
console.log("Calculadora de Propinas");
console.log("----------------");

const montoCuenta = parseFloat(prompt("Ingrese el monto de la cuenta: "));
if (isNaN(montoCuenta) || montoCuenta <= 0) {
    console.log("Por favor, ingrese un monto válido mayor que cero.");
}else {
    const propina10 = montoCuenta * 0.10;
    const propina15 = montoCuenta * 0.15;
    const propina20 = montoCuenta * 0.20;

    console.log('El monto de la cuenta es: $' + montoCuenta.toFixed(2));
    console.log('Propina del 10%: $' + propina10.toFixed(2));
    console.log('Propina del 15%: $' + propina15.toFixed(2));
    console.log('Propina del 20%: $' + propina20.toFixed(2));
}
