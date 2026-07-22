import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/common/ScrollToTop";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import AIAssistant from "./pages/AIAssistant";
import PlantLibrary from "./pages/PlantLibrary";
import PlantDetails from "./pages/PlantDetails";

function App() {

  return (

    <BrowserRouter>

      <ScrollToTop />

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/plants"
          element={<PlantLibrary />}
        />

        <Route
          path="/plants/:id"
          element={<PlantDetails />}
        />

        <Route
          path="/assistant"
          element={<AIAssistant />}
        />

      </Routes>

      <Footer />

    </BrowserRouter>

  );
}

export default App;