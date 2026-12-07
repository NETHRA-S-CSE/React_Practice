import { useState,useEffect } from "react";
function IncDec() {
  const [count, setCount] = useState(0);

  const inc=()=>{
    setCount(value => value + 1)
  }
  const dec=()=>{
    setCount(value => value - 1)
  }
  const res=()=>{
    setCount(0)
  }
  useEffect(()=>{
    console.log("Count changed to :",count);
  },[count]);
  return (
    <section className="page-card counter-page">
      <h1>Counter App</h1>
      <label>
        Enter a number: <input type="number" value={count} onChange={(event) => setCount(Number(event.target.value))} />
      </label>
      <h2>Count: {count}</h2>
           <button onClick={inc}>
                Increment
            </button>

            <button onClick={dec}>
                Decrement
            </button>

            <button onClick={res}>
                Reset
            </button>
    </section>
  );
}

export default IncDec;