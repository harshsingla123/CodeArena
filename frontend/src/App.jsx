import { useUser } from "@clerk/clerk-react";
import { Routes, Route, Navigate } from 'react-router'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import SessionPage from './pages/SessionPage'
import ProblemsPage from './pages/ProblemsPage'
import ProblemPage from './pages/ProblemPage'
import NotFoundPage from './pages/NotFoundPage'
import { Toaster } from "react-hot-toast";


function App() {
  const { isSignedIn ,isLoaded} = useUser()
  if(!isLoaded) return null;
  const signedInOnly = (page) => isSignedIn ? page : <Navigate to="/" replace />;
  return (
    <>
  
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={signedInOnly(<DashboardPage />)} />
        <Route path="/session/:id" element={signedInOnly(<SessionPage />)} />
        <Route path="/problems" element={signedInOnly(<ProblemsPage />)} />
        <Route path="/problem/:id" element={signedInOnly(<ProblemPage />)} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Toaster
        toastOptions={{
          duration: 3000,
          style: {
            background: "var(--color-base-100)",
            color: "var(--color-base-content)",
            border: "1px solid var(--color-base-300)",
          },
        }}
      />
    </>
  )
}

export default App;