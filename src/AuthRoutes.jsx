import React, { lazy, Suspense } from 'react';
import { AuthProvider } from './components/context/AuthContext';
import ProtectedRoute from './ProtectedRoute';
import { Route, Routes } from 'react-router-dom';
import Login from './Login';
import Dashboard from './Dashboard';
import { ThemeProvider } from './components/context/ThemeContext';
import Product from './components/ReduxToolkit/Product/Product';
import ProductDetails from './components/ReduxToolkit/Product/ProductDetails';
import Posts from './components/ReduxToolkit/Posts/Posts';
import Cart from './components/ReduxToolkit/Card/Card';
import User from './components/ReduxSaga/User/User';
import Products from './components/ReduxSaga/Products/Products';
import UserList from './components/Review/redux/UserList';
import FilterEmployee from './components/Hooks/FilterEmployees';
import FormValidation from './components/FormValidation/FormValidation';
import UserDataErrorBoundary from './components/ErrorHandling/ErrorBoundary';
import ProtectedRouteJwt from './ProtectedRoutesJwt';
import UpdateProduct from './components/Backend/UpdateProducts';
import ProductList from './components/Backend/ProductList';
import TodoApp from './components/TodoApp';
import Layout from './components/Hooks/Layout';
import FilterProducts from './components/Backend/FilterProducts';
import PostDashboard from './pages/PostDashboardPage';
import ProductCardPage from './pages/ProductCartPage';
import LoginForm from './components/FormIk/LoginForm';

const UserProfile = lazy(() => import('./components/HOC/UserProfile'));

const AuthRoutes = () => {
    return (
        <AuthProvider>
            <ThemeProvider>
                 <Suspense fallback={<div>Loading...</div>}>
                <Routes>
                    <Route path='/login' element={<Login />} />
                    <Route
                        path='/dashboard'
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path='/admin'
                        element={
                            <ProtectedRoute allowedroles={['admin']}>
                                <h1>Welcome to Admin page</h1>
                            </ProtectedRoute>
                        }
                    />
                    <Route path='/redux/products' element={<Product />} />
                    <Route path='/redux/productdetails/:id' element={<ProductDetails />} />
                    <Route path='/redux/posts' element={<Posts />} />
                    <Route path='/redux/card' element={<Cart />} />
                    <Route path='/redux/user' element={<User />} />
                    <Route path='/redux/product' element={<Products />} />
                    <Route path='/review/redux/user' element={<UserList />} />
                    <Route path='/filteremployees' element={<FilterEmployee />} />
                    <Route path='/formValidation' element={<FormValidation />} />
                    <Route
                        path='/userdetail/:userId'
                        element={
                            <UserDataErrorBoundary>
                                <UserProfile />{' '}
                            </UserDataErrorBoundary>
                        }
                    />
                    <Route path='/todoapp' element={<TodoApp />} />
                    <Route
                        path='/backend/updateproducts/:id'
                        element={
                            <ProtectedRouteJwt allowedroles={["admin"]}>
                                <UpdateProduct />
                            </ProtectedRouteJwt>
                        }
                    />
                     <Route path='/backend/products' element={<ProductList/>} />
                     <Route path='/layouteffect' element={<Layout />} />
                     <Route path='/filterproduct' element={<FilterProducts />} />
                     <Route path="/postdashboard" element={<PostDashboard />} />
                     <Route path="product/card" element={<ProductCardPage />} />
                     <Route path='/formik' element={<LoginForm />} />
                </Routes>
                </Suspense>
            </ThemeProvider>
        </AuthProvider>
    );
};

export default AuthRoutes;
