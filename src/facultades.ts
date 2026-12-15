import { PLANES } from "./carreras";

// Agrupa las carreras (`PLANES`) por facultad para el selector de carreras

export type Plan = (typeof PLANES)[number];

export interface Facultad {
  nombre: string;
  nombrecorto: string;
  // Archivo en public/facultades/
  logo: string;
  planes: Plan[];
}

const planes = (...nombrescortos: string[]) =>
  PLANES.filter((p) => nombrescortos.includes(p.nombrecorto));

export const FACULTADES: Facultad[] = [
  {
    nombre: "Facultad de Ciencias Económicas",
    nombrecorto: "FCE",
    logo: "fce.png",
    planes: planes("Contador", "Administración", "Economía", "Sistemas", "Actuario"),
  },
  {
    nombre: "Facultad de Psicología",
    nombrecorto: "PSI",
    logo: "psi.png",
    planes: planes("Psicología", "Terapia Ocupacional", "Musicoterapia"),
  },
  {
    nombre: "Facultad de Medicina",
    nombrecorto: "FMED",
    logo: "fmed.png",
    planes: planes("Medicina", "Enfermería", "Nutrición", "Kinesiología", "Obstetricia"),
  },
  {
    nombre: "Facultad de Arquitectura, Diseño y Urbanismo",
    nombrecorto: "FADU",
    logo: "fadu.png",
    planes: planes("Arquitectura", "Diseño Gráfico", "Indumentaria", "Textil", "Industrial", "Imagen y Sonido", "Diseño del Paisaje"),
  },
  {
    nombre: "Facultad de Derecho",
    nombrecorto: "DERECHO",
    logo: "derecho.png",
    planes: planes("Abogacía", "Traductorado"),
  },
  {
    nombre: "Facultad de Ciencias Sociales",
    nombrecorto: "FSOC",
    logo: "fsoc.png",
    planes: planes("Trabajo Social", "Relaciones del Trabajo", "Sociología"),
  },
  {
    nombre: "Facultad de Odontología",
    nombrecorto: "FOUBA",
    logo: "fouba.png",
    planes: planes("Odontología"),
  },
  {
    nombre: "Facultad de Ciencias Veterinarias",
    nombrecorto: "FVET",
    logo: "fvet.png",
    planes: planes("Veterinaria"),
  },
  {
    nombre: "Facultad de Farmacia y Bioquímica",
    nombrecorto: "FFYB",
    logo: "ffyb.png",
    planes: planes("Farmacia", "Bioquímica", "Biotecnología"),
  },
  {
    nombre: "Facultad de Agronomía",
    nombrecorto: "FAUBA",
    logo: "fauba.png",
    planes: planes("Agronomía", "Ciencias Ambientales", "Economía y Adm. Agrarias", "Diseño del Paisaje"),
  },
  {
    nombre: "Facultad de Ciencias Exactas y Naturales",
    nombrecorto: "FCEN",
    logo: "fcen.png",
    planes: planes("Computación", "Ciencias de Datos", "Biología"),
  },
  {
    nombre: "Facultad de Filosofía y Letras",
    nombrecorto: "FFYL",
    logo: "filo.png",
    planes: planes("Historia"),
  },
];

export const TODOS_LOS_PLANES: Plan[] = FACULTADES.flatMap((f) => f.planes);
