// =============================================
// MOCK ADMIN (login)
// =============================================
export const mockAdmin = {
  id: 1,
  nombre: "Administrador",
  correo: "admin@salon.com",
  password: "123456",
};

// =============================================
// MOCK CLIENTES
// =============================================
export let clientes = [
  {
    id: 1,
    nombre: "Ana",
    apellido: "Torres",
    telefono: "3001234567",
    correo: "ana@example.com",
    alias: "Ani",
    cedula: "1022334455",
  },
  {
    id: 2,
    nombre: "Maria",
    apellido: "Gómez",
    telefono: "3019876543",
    correo: "maria@example.com",
    alias: "Mari",
    cedula: "9988776655",
  },
];

// Obtener lista completa
export function getClientes() {
  return clientes;
}

// Buscar por ID
export function getClienteById(id) {
  return clientes.find((c) => c.id == id);
}

// Crear nuevo cliente
export function addCliente(data) {
  clientes.push({
    ...data,
    id: Date.now(),
  });
}

// Editar cliente
export function updateCliente(id, data) {
  clientes = clientes.map((c) => (c.id == id ? data : c));
}

// Eliminar cliente
export function deleteCliente(id) {
  clientes = clientes.filter((c) => c.id != id);
}

// =============================================
// MOCK SERVICIOS
// =============================================
export let servicios = [
  {
    id: 1,
    nombre: "Manicure Clásico",
    descripcion: "Limpieza, forma y esmalte tradicional",
    duracion: 45,
    precio: 25000,
    categoria: "Manos",
  },
  {
    id: 2,
    nombre: "Pedicure Spa",
    descripcion: "Tratamiento completo con exfoliación y masaje",
    duracion: 60,
    precio: 35000,
    categoria: "Pies",
  },
];

export function getServicios() {
  return servicios;
}

export function getServicioById(id) {
  return servicios.find((s) => s.id == id);
}

export function addServicio(data) {
  servicios.push({
    ...data,
    id: Date.now(),
  });
}

export function updateServicio(id, data) {
  servicios = servicios.map((s) => (s.id == id ? data : s));
}

export function deleteServicio(id) {
  servicios = servicios.filter((s) => s.id != id);
}

// =============================================
// MOCK CITAS
// =============================================
export let citas = [
  {
    id: 1,
    clienteId: 1,
    servicios: [1],
    fecha: "2025-01-12",
    hora: "10:00",
    estado: "pendiente",
    duracionTotal: 45, // suma de servicios
    especialistaId: 1, // admin (mock)
  },
];

export function getCitas() {
  return citas;
}

export function getCitaById(id) {
  return citas.find((c) => c.id == id);
}

export function addCita(data) {
  citas.push({
    ...data,
    id: Date.now(),
  });
}

export function updateCita(id, data) {
  citas = citas.map((c) => (c.id == id ? data : c));
}

export function deleteCita(id) {
  citas = citas.filter((c) => c.id != id);
}
