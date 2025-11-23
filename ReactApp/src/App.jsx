import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "incremented_age":
      return {
        age: state.age + 1,
      };
    case "decremented_age":
      return {
        age: state.age - 1,
      };
    case "reset_age":
      return {
        age: 0,
      };
    default :
      throw Error("Unknown action.");


}
}

export default function Counter() {
  const [state, dispatch] = useReducer(reducer, { age: 42 });

  return (
    <>
      <button
        onClick={() => {
          dispatch({ type: "incremented_age" });
        }}
      >
        Increment age
      </button>
      <button
        onClick={() => {
          dispatch({ type: "decremented_age" });
        }}
      > 
        Decrement age
      </button>
      <button
        onClick={() => {
          dispatch({ type: "reset_age" });
        }}
      >
        Reset age
      </button>
      <p>Hello! You are {state.age}.</p>
    </>
  );
}
