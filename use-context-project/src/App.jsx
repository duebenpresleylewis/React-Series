import { createContext, useState } from "react";
import "./App.css";
import ChildA from "./components/ChildA";

const ThemeContext = createContext("light");

function App() {
  // i am going to implement theme changer
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"))
  }
  return (
    <>
      <ThemeContext.Provider value={{theme, toggleTheme}}>
        <ChildA></ChildA>
        <div className="container" style={{backgroundColor:theme === "light" ? "beige" : "black"}}>
          <p>
            My name is Dueben Presley Lewis and I am the best coder out there.
          </p>
        </div>
      </ThemeContext.Provider>
    </>
  );
}

export default App;
export {ThemeContext}
// App
//  |
// ChildA 
//   |
// ChildB
//   |
// ChildC
