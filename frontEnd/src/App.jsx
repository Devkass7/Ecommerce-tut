import { Navbar } from "./Components/Navbar/Navbar";
import { BrowserRouter, Route, Routes } from "react-router";
import { Shop } from "./Pages/Shop";
// import './App.css'

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element ={<Shop/>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
