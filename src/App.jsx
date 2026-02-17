import Counter from "./Counter";

function App() {
  return (
    <div>
      <h1>Compound Pattern</h1>

      <Counter>
    
        <Counter.Increment />
        <Counter.Label>    <Counter.Count />My Flexible Counter</Counter.Label>
        <Counter.Decrement />
      </Counter>

    </div>
  );
}

export default App;
