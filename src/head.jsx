import { useState,useEffect } from "react";
function Head() {
  const [count, setCount] = useState(0);

  const inc=()=>{
    setCount(count+1)
  }
  const dec=()=>{
    setCount(count-1)
  }
  const res=()=>{
    setCount(0)
  }
  useEffect(()=>{
    console.log("Count changed to :",count);
  },[count]);
  return (
    <div>
      <h1>Counter App</h1>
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
    </div>
  );
}

export default Head;