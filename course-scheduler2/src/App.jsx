import { useState } from 'react'
import './App.css'
import {Routes, Route, Navigate} from "react-router-dom";
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import NavBar from "./components/NavBar.jsx";
import ProgressSummary from "./components/ProgressSummary.jsx";
import CourseCard from "./components/CourseCard.jsx";
import CourseList from "./components/CourseList.jsx";
import useFetch from "./hooks/useFetch";
import RequireAuth from './components/RequireAuth'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'

function App() {

  const BASE_URL = import.meta.env.VITE_API_BASE_URL

  const [count, setCount] = useState(0)
  const { data, isPending, error } = useFetch(`${BASE_URL}/courses`);
  console.log("Courses:", data);
    function RequireAuth({ children }) {
        const token = localStorage.getItem('accessToken')
        if (!token) return <Navigate to="/login" replace />
        return children
    }

  return (
    <>
      <NavBar />
        <Routes>
            <Route path="/" element={
                <RequireAuth>
                    <HomePage />
                </RequireAuth>
            } />
            <Route path="/login"    element={<LoginPage    />} />
            <Route path="/register" element={<RegisterPage />} />
          <Route
              path="/about"
              element={<AboutPage/>}
          />
        </Routes>
    </>
  )
}

export default App
