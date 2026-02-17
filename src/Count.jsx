import { useContext } from "react";

function Count(){
    const {count} = useContext(CounterContext);
    return <span>{count}</span>
}