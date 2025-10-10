import React from 'react';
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
import UserProfile from './components/HOC/UserProfile';
const AuthRoutes = () => {
    return (
        <AuthProvider>
            <ThemeProvider>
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
                    <Route path='/userdetail/:userId' element={<UserProfile />} />
                </Routes>
            </ThemeProvider>
        </AuthProvider>
    );
};

export default AuthRoutes;
