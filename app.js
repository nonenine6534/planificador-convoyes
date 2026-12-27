// Planificador de convoyes de entrenamiento: orden por carga y autonomía (datos ficticios).
const vehiculos = [
  { nombre: "Camión Alfa", cargaKg: 1800, capacidadKg: 2500, autonomiaKm: 420 },
  { nombre: "Camión Bravo", cargaKg: 900, capacidadKg: 2000, autonomiaKm: 300 },
  { nombre: "Furgón Charlie", cargaKg: 600, capacidadKg: 800, autonomiaKm: 520 },
];
function ocupacion(v) {
  if (v.capacidadKg <= 0) throw new Error("capacidad debe ser positiva");
  return Math.round((v.cargaKg / v.capacidadKg) * 1000) / 10;
}
function validar(lista) {
  for (const v of lista) {
    if (v.cargaKg < 0 || v.autonomiaKm <= 0) throw new Error(`datos inválidos en ${v.nombre}`);
    if (v.cargaKg > v.capacidadKg) throw new Error(`${v.nombre} supera su capacidad`);
  }
  return true;
}
// El convoy avanza a la autonomía del vehículo más corto: ese manda la parada.
function alcanceConvoy(lista) { return Math.min(...lista.map(v => v.autonomiaKm)); }
function paradasNecesarias(lista, distanciaKm) {
  if (distanciaKm < 0) throw new Error("distancia no puede ser negativa");
  const alcance = alcanceConvoy(lista);
  return Math.max(0, Math.ceil(distanciaKm / alcance) - 1);
}
function ordenar(lista) {
  validar(lista);
  // Menos autonomía primero (visible para quien lidera), luego mayor ocupación.
  return [...lista].sort((a, b) => a.autonomiaKm - b.autonomiaKm || ocupacion(b) - ocupacion(a));
}
if (require.main === module) {
  const orden = ordenar(vehiculos);
  orden.forEach((v, i) => console.log(`${i + 1}. ${v.nombre}: ${v.cargaKg}/${v.capacidadKg} kg (${ocupacion(v)}%), autonomía ${v.autonomiaKm} km`));
  console.log(`Alcance del convoy: ${alcanceConvoy(vehiculos)} km`);
  console.log(`Paradas de combustible para 900 km: ${paradasNecesarias(vehiculos, 900)}`);
}
module.exports = { vehiculos, ocupacion, validar, alcanceConvoy, paradasNecesarias, ordenar };
