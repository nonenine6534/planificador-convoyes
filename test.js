const assert = require("assert");
const { ocupacion, alcanceConvoy, paradasNecesarias, ordenar, vehiculos } = require("./app");
assert.strictEqual(ocupacion(vehiculos[0]), 72);
assert.strictEqual(alcanceConvoy(vehiculos), 300);
assert.strictEqual(paradasNecesarias(vehiculos, 900), 2);
assert.strictEqual(paradasNecesarias(vehiculos, 250), 0);
assert.strictEqual(ordenar(vehiculos)[0].nombre, "Camión Bravo");
assert.throws(() => ordenar([{ nombre: "X", cargaKg: 10, capacidadKg: 5, autonomiaKm: 100 }]));
console.log("OK 6 comprobaciones");
