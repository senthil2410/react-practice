import React from "react";
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import Login from "./components/Signin";
import Products from "./components/Products";
const App=()=>
{
    return(
    <Router>
        <Routes>
           <Route path="/signup" element={<Login />}/>
           <Route path="/product" element={<Products />}/>
        </Routes>
    </Router>
    )
}

export default App;