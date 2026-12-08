// Import useState Hook
import { useState } from "react";

// Create MyButton component
const MyButton = () => {

  // Initialize counter with value 0
  const [counter, setCounter] = useState(0);

  // Function to handle button click
  const handleClick = () => {

    // Increase counter by 1
    setCounter((prevCounter) => prevCounter + 1);
  };

  // Return JSX
  return (
    <>
      <button onClick={handleClick}>
        Clicked {counter}
      </button>
    </>
  );
};

// Export component
export default MyButton;
