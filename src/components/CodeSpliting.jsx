import { lazy, Suspense } from 'react';

const Product = lazy(
    () =>
        new Promise((resolve) => {
            setTimeout(() => {
                resolve(import('./Products'));
            }, 3000);
        }),
);

const CodeSpliting = () => {
    return (
        <Suspense fallback='Loading products....'>
            <Product />
        </Suspense>
    );
};

export default CodeSpliting;
