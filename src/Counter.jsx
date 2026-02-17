import { createContext, useContext, useState } from "react";

// 1️⃣ Create Context
const CounterContext = createContext();

// 2️⃣ Parent Component
function Counter({ children }) {
  const [count, setCount] = useState(0);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);

  return (
    <CounterContext.Provider value={{ count, increment, decrement }}>
      <div style={{ border: "2px solid black", padding: "20px", width: "250px" }}>
        {children}
      </div>
    </CounterContext.Provider>
  );
}

// 3️⃣ Sub Components

function Label({ children }) {
  return <h3>{children}</h3>;
}

function Count() {
  const { count } = useContext(CounterContext);
  return <p style={{ fontSize: "20px", backgroundColor:"red" }}>Count: {count}</p>;
}

function Increment({ icon = "+" }) {
  const { increment } = useContext(CounterContext);
  return <button onClick={increment}>{icon}</button>;
}

function Decrement({ icon = "-" }) {
  const { decrement } = useContext(CounterContext);
  return <button onClick={decrement}>{icon}</button>;
}

// 4️⃣ Attach Compound Components
Counter.Label = Label;
Counter.Count = Count;
Counter.Increment = Increment;
Counter.Decrement = Decrement;

export default Counter;
