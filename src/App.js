import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductDetails from './components/ProductDetail';
import { CardProvider } from './components/context/CardContext';
import Accessibility from './components/Accessibility';
import CodeSpliting from './components/CodeSpliting';
import ParentComponent from './components/ForwardingRef/ParentComponent';
import WithOutjsx from './components/Withoutjsx';
import Portal from './components/Portals/Portal';
import ErrorComponent from './components/ErrorBoundary/ErrorComponent';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import Performance from './components/Profiler/Profiler';
import ImageScroller from './components/AccessingDom/ImageScroller';
import ErrorDom from './components/AccessingDom/ErrorDom';
import ImageSubmit from './components/Uncontrolled/ImageSubmit';
import CustomElement from './components/CustomHtmlElement/CustomElement';
import ChatApp from './components/Hooks/ChatApp';
import Todo from './components/Hooks/Todo';
import SearchProduct from './components/Hooks/SearchProduct';
import AuthRoutes from './AuthRoutes';
import DisplayProduct from './components/HigherOrder/DisplayProduct';
import Child from './components/ChildandParent/Child';
import Parent from './components/ChildandParent/Parent';
import AppLayout from './AppLayout';
import LoginTime from './components/Hooks/LoginTime';
import ErrorChecking from './components/ErrorBoundary/ErrorChecking';
import FilteredProduct from './components/Hooks/FilterProduct';
import OptimisticList from './components/Hooks/OptimisticHook';
import Axios from './components/Axios';
import UncontrolledForm from './components/Uncontrolled/UncontrolledForm';
import AlertBox from './components/Portals/AlertBox';
import UserDetails from './components/Hooks/Paramshook/UserDetails';
import User from './components/Hooks/Paramshook/User';
import Transitionhook from './components/Hooks/Transitionhook';
import Todos from './components/ReduxToolkit/Todos/Todos';
import Counter from './components/ReduxToolkit/Counter/Counter';
import Users from './components/ReduxToolkit/Users/Users';

const Signin = lazy(() => import('./components/Signin'));
const Products = lazy(() => import('./components/Products'));

const App = () => {
    return (
        <Router>
            <CardProvider>
                <Suspense fallback={<h1>Loading page....</h1>}>
                    <Routes>
                        <Route element={<AppLayout />}>
                            <Route path='/*' element={<AuthRoutes />} />
                            <Route path='/signup' element={<Signin />} />
                            <Route path='/product' element={<Products />} />
                            <Route path='/productdetail' element={<ProductDetails />} />
                            <Route path='/lazy' element={<CodeSpliting />} />
                            <Route
                                path='/error'
                                element={
                                    <ErrorBoundary>
                                        <ErrorComponent />
                                    </ErrorBoundary>
                                }
                            />
                            <Route path='/forwardref' element={<ParentComponent />} />
                            <Route path='/withoutjsx' element={<WithOutjsx />} />
                            <Route path='/portal' element={<Portal />} />
                            <Route path='/profiler' element={<Performance />} />
                            <Route path='/useref' element={<ImageScroller />} />
                            <Route path='/errordom' element={<ErrorDom />} />
                            <Route path='/uncontrolled' element={<ImageSubmit />} />
                            <Route path='/uncontrolledform' element={<UncontrolledForm />} />
                            <Route path='/customelement' element={<CustomElement />} />
                            <Route path='/uselayout' element={<ChatApp />} />
                            <Route path='/usereducer' element={<Todo />} />
                            <Route path='/usetransition' element={<SearchProduct />} />
                            <Route path='/higherorder' element={<DisplayProduct />} />
                            <Route path='/liftstate' element={<Parent />} />
                            <Route path='/useeffect/logintime' element={<LoginTime />} />
                            <Route path='/errorboundry' element={<ErrorChecking />} />
                            <Route path='/usedefer' element={<FilteredProduct />} />
                            <Route path='useoptimistic' element={<OptimisticList />} />
                            <Route path='/axios' element={<Axios />} />
                            <Route path='/modal/alert' element={<AlertBox />} />
                            <Route path='/user' element={<User />} />
                            <Route path='/userdetails/:id' element={<UserDetails />} />
                            <Route path='/usetransitions' element={<Transitionhook />} />
                            <Route path='/todo/redux' element={<Todos />} />
                            <Route path='/counter/redux' element={<Counter />} />
                            <Route path='/user/redux' element={<Users />} />
                        </Route>
                    </Routes>
                </Suspense>
            </CardProvider>
        </Router>
    );
};

export default App;
