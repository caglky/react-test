/*function Child() {
  console.log("Child render");
  return <div>Child</div>; 
}

export default Child; */ //=>ilk kod

/*function Child({ count }){
    console.log("Child render");
    return <div>Child: {count}</div>
}

export default Child;*/   //=>ilk kodun değiştirilmiş hali
import React, {useEffect, useState, useLayoutEffect} from "react";
import useCounter from "./hooks/useCounter";

const Child = () => {
  const [isInitial, setIsInitial] = useState(false);

  const { count, increment, decrement, reset } = useCounter(5, isInitial);
  // console.log("Child normal console");


  // useEffect(() => {
  //    console.log("Child Render");

  // });

  //  useLayoutEffect(() => {
  //   console.log("Child layout render");
  // }, []);

  return (
    <div style = {{ padding: "40px" }}>
      <h1>Test</h1>
      <h1>Count: {count}</h1>
      <button onClick={increment}>Artır</button>
      <button onClick={decrement}>Azalt</button>
      <button onClick={reset}>Reset</button>
      <button onClick={() => setIsInitial(true)}>Initial'a setlesin</button>
    </div>
  );
};

export default Child