import { Routes, Route } from "react-router-dom"
import { SiteHeader, SiteFooter } from "./components.jsx"
import Home from "./pages/Home.jsx"
import About from "./pages/About.jsx"
import Projects from "./pages/Projects.jsx"

export default function App() {
  return (
    <div className="page">
      <SiteHeader />

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </div>

      <SiteFooter />
    </div>
  )
}
