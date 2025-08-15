import { create } from "zustand";
import type { DraftPatient, Patient } from "./types";
import { devtools, persist } from "zustand/middleware";
import { v4 as uuid } from "uuid";

type PatientState = {
  patients: Patient[];
  activeId: Patient["id"];
  addPatients: (data: DraftPatient) => void;
  deletePatient: (id: Patient["id"]) => void;
  getPatientById: (id: Patient["id"]) => void;
  updatePatient: (data: DraftPatient) => void;
};

const createPatient = (patient: DraftPatient): Patient => {
  return {
    ...patient,
    id: uuid(),
  };
};

export const usePatientStore = create<PatientState>()(
  devtools(
    persist(
      (set) => ({
        //En este arreglo se guardan los datos del paciente y su cuidador
        patients: [],
        activeId: "",
        //Esta funcion sirve para agregar nuevos pacientes
        addPatients: (data) => {
          const newPatient = createPatient(data);
          set((state) => ({
            patients: [...state.patients, newPatient],
          }));
        },
        //Esta funcion sirve para Eliminar pacientes
        deletePatient: (id) => {
          set((state) => ({
            patients: state.patients.filter((patient) => patient.id !== id),
          }));
        },
        //Esta funcion sive para obtenerner los datos del paciente mediante su id
        getPatientById: (id) => {
          set(() => ({
            activeId: id,
          }));
        },
        //Esta funcion sive para actualizar los datos del paciente y su cuidador
        updatePatient: (data) => {
          set((state) => ({
            patients: state.patients.map((patient) =>
              patient.id === state.activeId
                ? { id: state.activeId, ...data }
                : patient
            ),
            activeId: "",
          }));
        },
      }),
      {
        name: "patient-storage",
      }
    )
  )
);
