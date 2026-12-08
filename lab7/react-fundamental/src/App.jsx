
// A component must return a single parent element.
// <> </> is a React Fragment used to group multiple elements.
// Component names must start with a capital letter.
// All JSX tags must be properly closed.
// A JavaScript function returning JSX can be a React component.

// Import useState Hook from React
import { useState } from "react";

// STEP 1: Create App component
export default function App() {

  // STEP 2: Initialize state
  // counter = current state value
  // setCounter = function used to update counter
  // useState(10) = initial value of counter is 10

  const [counter, setCounter] = useState(10);

  // STEP 3: Create event handler function
  // This function executes whenever the button is clicked.

  function handleClick() {

    // Update counter by increasing its previous value by 1.
    // Functional update ensures we use the latest previous state.
    setCounter((prevCounter) => prevCounter + 1);

  }

  // STEP 4: Return JSX (UI)
  return (
    <>
      {/* Display heading */}
      <h1>Hello React</h1>

      {/* Display current counter value */}
      <h2>Counter: {counter}</h2>

      {/* onClick handles button click event */}
      <button onClick={handleClick}>
        Click me
      </button>

    </>
  );
}
