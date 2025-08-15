import { toast } from "react-toastify";
import { usePatientStore } from "../store";
import type { Patient } from "../types";
import PatientDetailsItem from "./PatientDetailsItem";

type PatientDetailProps = {
  patient: Patient;
};
// <div className="mx-5 my-10 px-5 py-10 bg-white shadow-md rounded-xl">
//   <p className="font-bold mb-3 text-gray-700 uppercase">
//     ID: {""}
//     <span className="font-normal">{patient.id}</span>
//   </p>
//   <p className="font-bold mb-3 text-gray-700 uppercase">
//     Nombre: {""}
//     <span className="font-normal">{patient.name}</span>
//   </p>
// </div>
export default function PatientDetails({ patient }: PatientDetailProps) {
  const deletePatient = usePatientStore((state) => state.deletePatient);
  const getPatientById = usePatientStore((state) => state.getPatientById);

  const handleClick = () => {
    deletePatient(patient.id);
    toast("Paciente Eliminado", {
      type: "error",
    });
  };
  return (
    <div className="mx-5 my-10 px-5 py-10 bg-white shadow-md rounded-xl">
      <PatientDetailsItem
        label="ID"
        data={patient.id}
      />
      <PatientDetailsItem
        label="Nombre"
        data={patient.name}
      />
      <PatientDetailsItem
        label="Propietario"
        data={patient.caretaker}
      />
      <PatientDetailsItem
        label="Correo"
        data={patient.email}
      />
      <PatientDetailsItem
        label="Fecha Alta"
        data={patient.date.toString()}
      />
      <PatientDetailsItem
        label="Sintomas"
        data={patient.symptoms}
      />
      <div className="flex flex-col lg:flex-row justify-between gap-3 mt-10">
        <button
          type="button"
          className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 font-black text-white uppercase rounded-lg"
          onClick={() => getPatientById(patient.id)}
        >
          Editar
        </button>
        <button
          type="button"
          className="py-2 px-10 bg-red-600 hover:bg-red-700 font-black text-white uppercase rounded-lg"
          onClick={handleClick}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
