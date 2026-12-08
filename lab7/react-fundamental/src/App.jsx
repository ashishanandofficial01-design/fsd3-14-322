
// ==========================================
// REACT FUNDAMENTALS
// ==========================================

// 1. A component must return a single parent element.
// 2. <> </> is a React Fragment.
// 3. Component names must start with a capital letter.
// 4. All JSX tags must be properly closed.
// 5. A JavaScript function returning JSX can be a component.


// ==========================================
// STEP 1: IMPORT COMPONENTS
// ==========================================

// Import MyButton component
import MyButton from "./components/MyButton";

// Import BookList component
import BookList from "./components/BookList";

// Import Book component (not directly used here)
// import Book from "./components/Book";

// Import useState (not currently used in App)
// import { useState } from "react";


// ==========================================
// STEP 2: CREATE APP COMPONENT
// ==========================================

export default function App() {

  // ========================================
  // STEP 3: RETURN JSX
  // ========================================

  return (
    <>

      {/* Main heading */}
      <h1>Hello React</h1>


      {/* ==================================
          MYBUTTON COMPONENT
          ================================== */}

      {/* Render MyButton five times.
          Each button has independent state. */}

      <MyButton />
      <MyButton />
      <MyButton />
      <MyButton />
      <MyButton />


      {/* ==================================
          BOOKLIST COMPONENT
          ================================== */}

      {/* Render BookList component */}
      <BookList />


      {/* ==================================
          APP LEVEL COUNTER
          CURRENTLY NOT IN USE
          ================================== */}

      {/*
      const [counter, setCounter] = useState(10);

      function handleClick() {
        setCounter((prevCounter) => prevCounter + 1);
      }

      <h2>Counter: {counter}</h2>
      <button onClick={handleClick}>Click me</button>
      */}

    </>
  );
}

// ==========================================
// END OF APP COMPONENT
// ==========================================
