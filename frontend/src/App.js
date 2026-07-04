import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';

import Profile from './pages/Profile';
import UserList from './pages/Users/UserList';
import UserForm from './pages/Users/UserForm';
import ProtectedRoute from "./components/ProtectedRoute"

import TaskList from './pages/Tasks/TaskList';
import TaskForm from './pages/Tasks/TaskForm';

function App() {

  const token = localStorage.getItem("token") || sessionStorage.getItem("token")

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/Login' element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
        
        <Route path='/' element={token ? <h1>Home Page</h1> : <Navigate to="/Login" />} />

        <Route path='/Profile' element={<ProtectedRoute><Profile /></ProtectedRoute>} />

        <Route path='/Users' element={ <ProtectedRoute><UserList /></ProtectedRoute>} />

        <Route path='/Users/Create' element={ <ProtectedRoute><UserForm /></ProtectedRoute>} />

        <Route path='/Users/Edit/:id' element={<ProtectedRoute><UserForm /></ProtectedRoute>} />

        <Route path='/Tasks' element={<ProtectedRoute><TaskList /></ProtectedRoute>} />

        <Route path='/Tasks/Create' element={<ProtectedRoute><TaskForm /></ProtectedRoute>} />

        <Route path='*' element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
