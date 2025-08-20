import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import ProductDetails from "./components/ProductDetail";
import { CardProvider } from "./components/context/CardContext";
import Accessibility from "./components/Accessibility";
import CodeSpliting from "./components/CodeSpliting";



const Signin=lazy(()=>import("./components/Signin"));
const Products=lazy(()=>import("./components/Products"));


const App=()=>
{
    return(
    <Router>
         <CardProvider>
        <Suspense fallback={<h1>Loading page....</h1>}>
        <Routes>
           <Route path="/signup" element={<Signin />}/>
           <Route path="/product" element={<Products />}/>
           <Route path="/productdetail" element={<ProductDetails />}/>
           <Route path="/lazy" element={<CodeSpliting/>} />
        </Routes>
        </Suspense>
           
         </CardProvider>
    </Router>
    )
}

export default App;