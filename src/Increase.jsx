import { useContext } from "react";
import { Counter } from "./Counter";


export function Increase({icon}){


    const {increae} = useContext(Counter);

    return <button onClick={increae}>{icon}</button>

    

}