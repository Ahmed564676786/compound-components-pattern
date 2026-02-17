import { useContext } from "react";
import { Counter } from "./Counter";


export function Decrease({icon}){

    const {decrease} = useContext(Counter);
    return <button onClick={decrease}>{icon}</button>


}