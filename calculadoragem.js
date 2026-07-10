// --- CALCULADORA DE IVA Y PROPINAS INTERACTIVA ---

// Importamos el módulo 'prompt-sync' y lo inicializamos
const prompt = require('prompt-sync')({ sigint: true });

// Definimos la tasa de IVA como una constante (15%)
const TASA_IVA = 0.15;

// Solicitamos el valor de la compra al usuario y lo convertimos a número decimal
let valorCompra = parseFloat(prompt('Por favor, ingresa el valor de la compra: $'));

// Validación para asegurarnos de que el ingreso sea un número válido
if (isNaN(valorCompra) || valorCompra <= 0) {
    console.log("Error: Por favor, ingresa un número válido mayor a 0.");
} else {
    
    // Función para procesar todos los cálculos de la cuenta
    function calcularCuenta(subtotal) {
        // Cálculo del IVA
        let valorIVA = subtotal * TASA_IVA;
        let totalConIva = subtotal + valorIVA;
        
        // Cálculo de propinas (basadas en el valor base/subtotal)
        let propina10 = subtotal * 0.10;
        let propina15 = subtotal * 0.15;
        let propina20 = subtotal * 0.20;
        
        // Retornamos un objeto con todos los datos formateados a 2 decimales
        return {
            subtotal: subtotal.toFixed(2),
            iva: valorIVA.toFixed(2),
            totalConIva: totalConIva.toFixed(2),
            propina10: propina10.toFixed(2),
            propina15: propina15.toFixed(2),
            propina20: propina20.toFixed(2),
            totalConPropina10: (totalConIva + propina10).toFixed(2),
            totalConPropina15: (totalConIva + propina15).toFixed(2),
            totalConPropina20: (totalConIva + propina20).toFixed(2)
        };
    }

    // Ejecutamos la función
    let cuenta = calcularCuenta(valorCompra);

    // --- PRESENTACIÓN DE RESULTADOS ---
    console.log(`\n======================================`);
    console.log(`          DETALLE DE FACTURA          `);
    console.log(`======================================`);
    console.log(`Valor Base (Subtotal): $${cuenta.subtotal}`);
    console.log(`IVA (15%):             $${cuenta.iva}`);
    console.log(`--------------------------------------`);
    console.log(`Total Neto (con IVA):  $${cuenta.totalConIva}`);
    console.log(`======================================`);
    console.log(`      OPCIONES DE PROPINA + TOTAL     `);
    console.log(`======================================`);
    console.log(`Opción 10% Pro. ($${cuenta.propina10}) -> Total: $${cuenta.totalConPropina10}`);
    console.log(`Opción 15% Pro. ($${cuenta.propina15}) -> Total: $${cuenta.totalConPropina15}`);
    console.log(`Opción 20% Pro. ($${cuenta.propina20}) -> Total: $${cuenta.totalConPropina20}`);
    console.log(`======================================\n`);
}