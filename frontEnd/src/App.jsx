import { Navbar } from "./Components/Navbar/Navbar";
import { BrowserRouter, Route, Routes } from "react-router";
import { Shop } from "./Pages/Shop";
import { ProductPage} from "./Pages/ProductPage"
import {ShopCategory} from "./Pages/ShopCategory";
import {Cart} from "./Pages/Cart"
import { LogInSingUp } from "./Pages/LogInSingUp"
import Footer from "./Components/Footer/Footer";
// import './App.css'
import men_banner from "../src/Components/Assets/banner_mens.png"
import women_banner from "../src/Components/Assets/banner_women.png"
import kids_banner from "../src/Components/Assets/banner_kids.png"
import ProductDisplay from "./Components/ProductDisplay/ProductDisplay";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element ={<Shop/>} />
        <Route path="/products"  element = {<ProductPage />}/>
        <Route path="/men"  element = {<ShopCategory category="men"  banner={men_banner}/>}/>
        <Route path="/women"  element = {<ShopCategory category="women" banner =  {women_banner}/>}/>
        <Route path="/kids"  element = {<ShopCategory category="kid" banner = {kids_banner}/>}/>
        <Route path="/product/:id"  element= {<ProductDisplay />} />
    <Route path="/login" element={<LogInSingUp />}/>
        <Route path="/cart" element = {<Cart />} />
         <Route path="/cart" element = {<Cart />} />
         <Route path="/login" element = {<LogInSingUp />} />
        </Routes>
      
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
