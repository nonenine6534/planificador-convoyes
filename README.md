# Planificador de convoyes

Ordena vehículos de un convoy de entrenamiento según carga y autonomía, y calcula paradas de combustible. Proyecto educativo de práctica de Carlos Destrades (nonenine6534), datos ficticios.

## Problema que resuelve
Un convoy no llega tan lejos como su vehículo más autónomo, sino como el de **menor autonomía**. El planificador hace visible ese límite, ordena por él y calcula cuántas paradas exige una distancia dada, rechazando cargas por encima de la capacidad.

## Cómo ejecutarlo
```bash
node app.js
node test.js
```
Sin dependencias (Node.js estándar).

## Ejemplo
```text
1. Camión Bravo: 900/2000 kg (45%), autonomía 300 km
Alcance del convoy: 300 km
Paradas de combustible para 900 km: 2
```

## Mejora del 2026-12-27
- Modelo real de vehículo (carga, capacidad, autonomía) en vez de valores genéricos.
- Ocupación %, alcance del convoy, paradas necesarias y validación de sobrecarga.
- `test.js` con 6 comprobaciones usando `assert`.
