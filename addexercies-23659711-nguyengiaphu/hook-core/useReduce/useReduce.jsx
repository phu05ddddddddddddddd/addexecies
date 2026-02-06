import { useReducer } from "react";

function reducer(state, action) {
  console.log("Reducer được gọi");
  console.log("State hiện tại:", state);
  console.log("Action nhận được:", action);

  switch (action.type) {
    case "increment": {
      const newState = state + 1;
      console.log("State mới:", newState);
      return newState;
    }
    case "decrement": {
      const newState = state - 1;
      console.log("State mới:", newState);
      return newState;
    }
    case "reset":
      console.log("State mới: 0");
      return 0;
    default:
      return state;
  }
}


function UseReducerDemo() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div>
      <h3>useReducer Demo</h3>
      <p>{count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}

export default UseReducerDemo;
