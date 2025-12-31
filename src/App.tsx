import "./App.css"
import {useState} from "react"
import Toggle from "./components/Toggle"
import useLocalStorage  from "use-local-storage";
function App() {
  const currDate = new Date();
    const preference = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const [isdark , setisdark] = useLocalStorage("isdark",preference);
  return (
    <div className="App" data-theme={isdark ? "dark" : "light"}>
      <Toggle
      ischecked={isdark}
      handleChange={()=>setisdark(!isdark)}
      />
      <h1 className="title">Hello, world!</h1>
      <div className="box">
        <h2 > It is {currDate.toLocaleDateString()} and the time now is {currDate.toLocaleTimeString()}.</h2>
      </div>
    </div>
  );
}

export default App;