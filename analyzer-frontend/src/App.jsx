

import "./components/QuantumVisualizer.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Demo from "./components/Demo";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import LiveBackground from "./components/LiveBackground";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="quantum-bg text-white overflow-x-hidden">
      <LiveBackground />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;
