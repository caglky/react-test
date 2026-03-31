import React, {useEffect, useState, useLayoutEffect} from "react";
import useCounter from "./hooks/useCounter";
import Child from './Child'
import useApiReq from "./hooks/useApiReq";
//import Child from "./Child";

const Parent = () => {

  const {data, loading, error} = useApiReq("https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags,codes");

useEffect(() => {
  console.log("Data: ", data);
}, [data]);

  // useEffect(() => {
  //   console.log("Parent render");
  // });

  // useLayoutEffect(() => {
  //   console.log("Parent layout render");
  // }, []);

  
  // console.log("Parent normal console");

  return (
    <div style = {{ padding: "40px" }}>
      {/* <h1>Test</h1>
      <h1>Count: {count}</h1>
      <button onClick={increment}>Artır</button>
      <button onClick={decrement}>Azalt</button>
      <button onClick={reset}>Reset</button>
      <button onClick={() => setIsInitial(true)}>Initial'a setlesin</button> */}
      {/*<Child count= {count} /> */}
      {/* <Child />
      <Child />
      <Child />
      <Child /> */}

      {loading ? <div>Veri bekleniyor...</div> : <div>Veri Geldi</div>}
    </div>
  );
}

export default Parent; 
