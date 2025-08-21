import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import ProductDetails from "./components/ProductDetail";
import { CardProvider } from "./components/context/CardContext";
import Accessibility from "./components/Accessibility";
import CodeSpliting from "./components/CodeSpliting";
import ParentComponent from "./components/ForwardingRef/ParentComponent";
import WithOutjsx from "./components/Withoutjsx";
import Portal from "./components/Portals/Portal";
import ErrorComponent from "./components/ErrorBoundary/ErrorComponent";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";
import Performance from "./components/Profiler/Profiler";
import ImageScroller from "./components/AccessingDom/ImageScroller";
import ErrorDom from "./components/AccessingDom/ErrorDom";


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
           <Route path="/error" element={<ErrorBoundary><ErrorComponent/></ErrorBoundary>} />
           <Route path="/forwardref" element={<ParentComponent />}/>
           <Route path="/withoutjsx" element={<WithOutjsx/>} />
           <Route path="/portal" element={<Portal />} />
           <Route path="/profiler" element={<Performance />} />
           <Route path="/useref" element={<ImageScroller />} />
           <Route path="/errordom" element={<ErrorDom />} />
        </Routes>
        </Suspense>
           
         </CardProvider>
    </Router>
    )
}

export default App;