import React from "react";
//import Child from "./Child";

function Parent() {
  const [count, setCount] = React.useState(0);

  console.log("Parent render");

  return (
    <div style = {{ padding: "40px" }}>
      <h1>Test</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Artır</button>
      {/*<Child count= {count} /> */}
      <Child />
    </div>
  );
}

const Child = React.memo(() => {
  console.log("Child render");
  return <div>Child</div>;
});

export default Parent; 
