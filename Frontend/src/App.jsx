import { BrowserRouter, Routes, Route } from "react-router-dom";
import Visualizer from "./pages/Visualizer";
import Footer from "./pages/Footer";

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-slate-950 text-white">
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Visualizer />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;