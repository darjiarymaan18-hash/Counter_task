import React, { useState } from "react";
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => {
     setCount(count+1);  
  };

  const decrease = () => {
    setCount(count-1);

  };

  const reset = () => {
    setCount(0); 
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="count">{count}</h1>

        <div className="buttons">
          <button onClick=  {increase} className="btn green"> + </button>
          <button onClick={decrease} className="btn blue"> - </button>
          <button onClick={reset} className="btn gray"> Reset </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;