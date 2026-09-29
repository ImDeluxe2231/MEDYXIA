export const examTypeData = [
  { tipo: "Ingreso", evaluaciones: 45 },
  { tipo: "Periódico", evaluaciones: 52 },
  { tipo: "Retiro", evaluaciones: 18 },
  { tipo: "Reincorporación", evaluaciones: 9 },
];

export const aptitudChartData = [
  { name: "Apto", value: 98, color: "#10B981" },
  { name: "Observado", value: 18, color: "#F59E0B" },
  { name: "No Apto", value: 8, color: "#EF4444" },
];

export const patients = [
  { hora: "07:45", dni: "72453891", nombre: "Carlos Mendoza Ríos", empresa: "Minera del Sur S.A.", protocolo: "Periódico Anual", triaje: true, lab: true, audio: true, rayosX: true, dictamen: "apto" as const },
  { hora: "08:12", dni: "45821673", nombre: "Rosa Huanca Mamani", empresa: "Construcciones Andina S.A.C.", protocolo: "Ingreso", triaje: true, lab: true, audio: false, rayosX: false, dictamen: "observado" as const },
  { hora: "08:34", dni: "61934782", nombre: "Jorge Chávez Velarde", empresa: "Petroperú S.A.", protocolo: "Periódico Anual", triaje: true, lab: true, audio: true, rayosX: false, dictamen: "apto" as const },
  { hora: "08:55", dni: "38471956", nombre: "Luz Marina Quispe Torres", empresa: "Cerro Verde S.A.A.", protocolo: "Reincorporación", triaje: true, lab: false, audio: false, rayosX: false, dictamen: "observado" as const },
  { hora: "09:10", dni: "52847301", nombre: "Miguel Ángel Flores Cruz", empresa: "Minera del Sur S.A.", protocolo: "Retiro", triaje: true, lab: true, audio: true, rayosX: true, dictamen: "no_apto" as const },
  { hora: "09:28", dni: "84612953", nombre: "Sandra Morales Delgado", empresa: "Sika Perú S.A.C.", protocolo: "Ingreso", triaje: true, lab: false, audio: false, rayosX: false, dictamen: null },
  { hora: "09:45", dni: "19483726", nombre: "Antonio Ramos Salinas", empresa: "Grña. y Montero S.A.A.", protocolo: "Periódico Anual", triaje: false, lab: false, audio: false, rayosX: false, dictamen: null },
  { hora: "10:03", dni: "63892145", nombre: "Patricia León Vásquez", empresa: "Cerro Verde S.A.A.", protocolo: "Periódico Anual", triaje: true, lab: true, audio: true, rayosX: true, dictamen: "apto" as const },
];

export const companies = [
  { id: 1, ruc: "20100135800", razon: "Minera del Sur S.A.", sector: "Minería", trabajadores: 342, protocolos: 3, activa: true },
  { id: 2, ruc: "20492600953", razon: "Construcciones Andina S.A.C.", sector: "Construcción", trabajadores: 187, protocolos: 2, activa: true },
  { id: 3, ruc: "20131372421", razon: "Petroperú S.A.", sector: "Hidrocarburos", trabajadores: 256, protocolos: 4, activa: true },
  { id: 4, ruc: "20370146994", razon: "Cerro Verde S.A.A.", sector: "Minería", trabajadores: 512, protocolos: 5, activa: true },
  { id: 5, ruc: "20100026308", razon: "Grña. y Montero S.A.A.", sector: "Ingeniería", trabajadores: 95, protocolos: 2, activa: false },
  { id: 6, ruc: "20523184541", razon: "Sika Perú S.A.C.", sector: "Manufactura", trabajadores: 78, protocolos: 1, activa: true },
];

export const protocolExams = [
  { id: 1, nombre: "Examen Médico Ocupacional", obligatorio: true, categoria: "Clínico" },
  { id: 2, nombre: "Hemograma Completo", obligatorio: true, categoria: "Laboratorio" },
  { id: 3, nombre: "Perfil Lipídico", obligatorio: false, categoria: "Laboratorio" },
  { id: 4, nombre: "Glucosa en Ayunas", obligatorio: true, categoria: "Laboratorio" },
  { id: 5, nombre: "Audiometría Tonal Liminar", obligatorio: true, categoria: "Auxiliar" },
  { id: 6, nombre: "Espirometría", obligatorio: false, categoria: "Auxiliar" },
  { id: 7, nombre: "Radiografía de Tórax PA", obligatorio: false, categoria: "Imagen" },
  { id: 8, nombre: "Electrocardiograma de Reposo", obligatorio: false, categoria: "Auxiliar" },
];

export const triajeQueue = [
  { nombre: "Sandra Morales Delgado", empresa: "Sika Perú S.A.C.", hora: "09:28", estacion: "Triaje", espera: 8 },
  { nombre: "Antonio Ramos Salinas", empresa: "Grña. y Montero S.A.A.", hora: "09:45", estacion: "Laboratorio", espera: 25 },
  { nombre: "Carmen Díaz Navarro", empresa: "Minera del Sur S.A.", hora: "10:15", estacion: "Audiometría", espera: 12 },
  { nombre: "Pedro Huamán Ccori", empresa: "Cerro Verde S.A.A.", hora: "10:30", estacion: "Médico Occ.", espera: 35 },
];

export const weekAppointments = [
  { day: 0, hour: "08:00", empresa: "Minera del Sur S.A.", count: 25, color: "#0284C7" },
  { day: 0, hour: "10:30", empresa: "Cerro Verde S.A.A.", count: 18, color: "#8B5CF6" },
  { day: 1, hour: "09:00", empresa: "Petroperú S.A.", count: 12, color: "#F59E0B" },
  { day: 2, hour: "08:00", empresa: "Construcciones Andina", count: 30, color: "#10B981" },
  { day: 2, hour: "14:00", empresa: "Sika Perú S.A.C.", count: 8, color: "#EF4444" },
  { day: 3, hour: "09:30", empresa: "Cerro Verde S.A.A.", count: 22, color: "#8B5CF6" },
  { day: 4, hour: "08:00", empresa: "Grña. y Montero", count: 14, color: "#F59E0B" },
];
