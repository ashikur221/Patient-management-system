import { PatientContext } from "@/context";
import { useContext } from "react";


export const usePatientHook = () => {
    return useContext(PatientContext);
    
};
