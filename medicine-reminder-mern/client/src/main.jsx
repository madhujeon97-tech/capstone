import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import Dashboard from './pages/Dashboard';
import MedicineForm from './pages/MedicineForm';
import './styles.css';
function HomeRedirect(){const {user,loading}=useAuth();if(loading)return <div className="center-screen">Loading…</div>;return <Navigate to={user?'/dashboard':'/login'} replace/>;}
function App(){return <AuthProvider><BrowserRouter><Routes><Route path="/" element={<HomeRedirect/>}/><Route path="/login" element={<LoginPage/>}/><Route path="/register" element={<RegisterPage/>}/><Route path="/dashboard" element={<ProtectedRoute><Layout><Dashboard/></Layout></ProtectedRoute>}/><Route path="/medicines/new" element={<ProtectedRoute><Layout><MedicineForm/></Layout></ProtectedRoute>}/><Route path="/medicines/:id/edit" element={<ProtectedRoute><Layout><MedicineForm/></Layout></ProtectedRoute>}/><Route path="*" element={<HomeRedirect/>}/></Routes></BrowserRouter></AuthProvider>;}
ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
