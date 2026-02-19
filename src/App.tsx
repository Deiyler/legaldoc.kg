import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import DocumentForm from "./pages/DocumentForm";
import Preview from "./pages/Preview";
import Success from "./pages/Success";
import Header from "./components/Header";
import Privacy from "./pages/Privacy";
import About from "./pages/About";
import ThemeSwitcher from "./components/ThemeSwitcher";
import Terms from "./pages/Terms";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Router>

        <div className="fixed top-4 right-4 z-50">
          <ThemeSwitcher dark={dark} setDark={setDark} />
        </div>


        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/form/:type" element={<DocumentForm />} />
          <Route path="/preview" element={<Preview />} />
          <Route path="/success" element={<Success />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;




