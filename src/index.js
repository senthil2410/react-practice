import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
const container=document.getElementById('root',
    { identifierPrefix: 'first-app'}
);
 
const root = createRoot(container, { identifierPrefix: 'first-app ' });

root.render(
 <StrictMode>
    <App />
</StrictMode>
);


// const container1=document.getElementById('root1',
//      { identifierPrefix: 'second-app '}
//  );
// const root1 = createRoot(container1, { identifierPrefix: 'second-app ' });
// root1.render(<App />)

