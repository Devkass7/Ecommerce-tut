import { Navbar } from "./Components/Navbar/Navbar";
import { BrowserRouter, Route, Routes } from "react-router";
import { Shop } from "./Pages/Shop";
import { LogInSingUp } from "./Pages/LogInSingUp"
// import './App.css'

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element ={<Shop/>} />
        <Routes path="/products"  element = {<Product />}/>
        <Routes path="/men"  element = {<ShopCagory category="men" />}/>
        <Routes path="/women"  element = {<ShopCagory category="women" />}/>
        <Routes path="/kids"  element = {<ShopCagory category="kids" />}/>
        <Route path="/products/:id"  element= {<Product />} />

        <Route path="/cart" element = {<Cart />} />
         <Route path="/cart" element = {<Cart />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
