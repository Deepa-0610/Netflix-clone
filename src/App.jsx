import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import  supabase  from "./supabaseClient"; // make sure you have this
import AuthPage from "./pages/AuthPage"; // your login/signup page
import Home from "./pages/Home"; // your movie display page
import Navbar from "./componentss/Navbar";
import Featured from "./componentss/Featured";
function ProtectedRoute({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  if (loading) return null;

  return session ? children : <Navigate to="/auth" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/auth" element={<AuthPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Navbar/>
            <Featured/>
            <Home /> {/* ✅ Your existing movie page stays untouched */}
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
