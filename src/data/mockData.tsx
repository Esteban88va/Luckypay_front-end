// Datos mock para demostración

export interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  age: number;
  weight: number;
  ownerId: string;
  ownerName: string;
  imageUrl: string;
  lastVisit?: string;
  nextAppointment?: string;
}

export interface Appointment {
  id: string;
  petId: string;
  petName: string;
  clientId: string;
  clientName: string;
  date: string;
  time: string;
  service: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  veterinarian?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // en minutos
  price: number;
  category: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  specialization?: string;
  imageUrl?: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  registeredDate: string;
  petsCount: number;
}

export const mockClientes = [
  {
    id: 1,
    nomb: "Juan",
    apell: "Pérez",
    tipoDoc: "CC",
    numDoc: "1012345678",
    direc: "Calle 45 # 12-30",
    tele: "3001112233",
    ciudad: "Bogotá",
    departamento: "Cundinamarca",
    tipCli: "Regular",
    pts: 120,
  },
  {
    id: 2,
    nomb: "Laura",
    apell: "Martínez",
    tipoDoc: "CC",
    numDoc: "1023456789",
    direc: "Carrera 7 # 80-15",
    tele: "3012223344",
    ciudad: "Bogotá",
    departamento: "Cundinamarca",
    tipCli: "Frecuente",
    pts: 480,
  },
  {
    id: 3,
    nomb: "Carlos",
    apell: "Rodríguez",
    tipoDoc: "CE",
    numDoc: "E123456",
    direc: "Avenida 68 # 22-10",
    tele: "3023334455",
    ciudad: "Medellín",
    departamento: "Antioquia",
    tipCli: "Regular",
    pts: 60,
  },
];

export const mockBicicletas = [
  { id: 1, marca: "GW", modelo: "Shark 29", color: "Negro" },
  { id: 2, marca: "Trek", modelo: "Marlin 5", color: "Rojo" },
  { id: 3, marca: "Specialized", modelo: "Rockhopper", color: "Azul" },
  { id: 4, marca: "Scott", modelo: "Aspect 950", color: "Gris" },
];

export const mockServicios = [
  {
    id: 1,
    nombre: "Mantenimiento general",
    descripcion: "Revisión completa, lubricación y ajuste de componentes",
    precio: 60000,
    duracionEstimada: 60, // minutos
    activo: true,
  },
  {
    id: 2,
    nombre: "Cambio de frenos",
    descripcion: "Reemplazo de pastillas o zapatas y ajuste del sistema",
    precio: 35000,
    duracionEstimada: 30,
    activo: true,
  },
  {
    id: 3,
    nombre: "Ajuste de cambios",
    descripcion: "Calibración de desviador trasero y delantero",
    precio: 25000,
    duracionEstimada: 30,
    activo: true,
  },
  {
    id: 4,
    nombre: "Cambio de llanta",
    descripcion: "Montaje de llanta o neumático y revisión de rin",
    precio: 20000,
    duracionEstimada: 20,
    activo: true,
  },
  {
    id: 5,
    nombre: "Alineación de ruedas",
    descripcion: "Centrado de rin y tensión de radios",
    precio: 30000,
    duracionEstimada: 45,
    activo: false,
  },
];

export const mockOrdenes = [
  {
    id: 1,
    descripcionProblema: "Los frenos traseros no responden bien",
    fechaAgendada: "2026-12-15T10:00:00",
    fechaIngreso: null,
    costoTotal: 35000,
    estado: "Pendiente",
    bicicleta: "GW Shark 29",
    cliente: "Juan Pérez",
  },
  {
    id: 2,
    descripcionProblema: "Mantenimiento antes de un viaje largo",
    fechaAgendada: "2026-12-12T14:30:00",
    fechaIngreso: "2026-12-12T14:40:00",
    costoTotal: 60000,
    estado: "En proceso",
    bicicleta: "Trek Marlin 5",
    cliente: "Laura Martínez",
  },
  {
    id: 3,
    descripcionProblema: "Se salta la cadena al cambiar de piñón",
    fechaAgendada: "2026-12-05T09:00:00",
    fechaIngreso: "2026-12-05T09:05:00",
    costoTotal: 25000,
    estado: "Finalizada",
    bicicleta: "Specialized Rockhopper",
    cliente: "Carlos Rodríguez",
  },
];

export const mockProductos = [
  { id: 1, nomb: "Casco ciclista", descri: "Casco ajustable con ventilación", precio: 85000, stock: 12 },
  { id: 2, nomb: "Cámara 29\"", descri: "Cámara de repuesto con válvula presta", precio: 18000, stock: 40 },
  { id: 3, nomb: "Kit de parches", descri: "Parches y pegante para pinchazos", precio: 7000, stock: 55 },
  { id: 4, nomb: "Luz delantera LED", descri: "Recargable por USB, 3 modos", precio: 32000, stock: 3 },
  { id: 5, nomb: "Candado en U", descri: "Candado de acero reforzado", precio: 54000, stock: 0 },
];

export const mockEmpleados = [
  {
    id: 10,
    nomb: "Roberto",
    apell: "Sánchez",
    tele: "3101112233",
    direc: "Calle 10 # 5-20",
    ciudad: "Bogotá",
    cargo: 2,
    sueldo: 2200000,
  },
  {
    id: 11,
    nomb: "Ana",
    apell: "López",
    tele: "3112223344",
    direc: "Carrera 15 # 90-12",
    ciudad: "Bogotá",
    cargo: 3,
    sueldo: 1800000,
  },
  {
    id: 12,
    nomb: "María",
    apell: "García",
    tele: "3123334455",
    direc: "Avenida 19 # 100-45",
    ciudad: "Bogotá",
    cargo: 1,
    sueldo: 3500000,
  },
];

export const nombresCargo = {
  1: "Administrador",
  2: "Mecánico",
  3: "Vendedor",
};