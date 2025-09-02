import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { Provider } from 'react-redux';
import Store from './components/Store';
const container = document.getElementById('root');

const root = createRoot(container, { identifierPrefix: 'first-app ' });

root.render(
    <StrictMode>
        <Provider store={Store}>
            <App />
        </Provider>
    </StrictMode>,
);

// const container1=document.getElementById('root1');
// const root1 = createRoot(container1, { identifierPrefix: 'second-app ' });
// root1.render(<App />)
