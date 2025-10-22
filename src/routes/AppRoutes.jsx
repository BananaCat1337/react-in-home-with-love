import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home';
import { ROUTES } from './routes';
import ProductPage from '../pages/ProductPage';

export default function AppRoutes() {
    return (
        <Routes>
            <Route path={ROUTES.HOME} element={<Home />}></Route>
            <Route path={ROUTES.PRODUCT} element={<ProductPage />}></Route>
        </Routes>
    );
}
