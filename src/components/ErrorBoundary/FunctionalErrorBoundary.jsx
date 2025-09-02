import React from 'react';
import { ErrorBoundary } from 'react-error-boundary';

const ErrorFallback = (props) => {
    console.log(props);

    const { error, resetErrorBoundary } = props;
    return (
        <div>
            <pre style={{ color: 'red' }}>{error.message}</pre>
            <button onClick={() => resetErrorBoundary()}>Try again</button>
        </div>
    );
};

const FunctionalErrorBoundary = ({ children, resetKeys }) => {
    return (
        <ErrorBoundary FallbackComponent={ErrorFallback} resetKeys={resetKeys}>
            {children}
        </ErrorBoundary>
    );
};

export default FunctionalErrorBoundary;
