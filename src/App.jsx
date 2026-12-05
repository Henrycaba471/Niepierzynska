
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header";
import Footer from "./components/footer/Footer";
import Home from "./pages/Home/Home";
import HouseRules from "./pages/Rules/Rules";
import Responsibilities from "./pages/Responsabilities/Responsabilities";
import ScheduleHouse from "./pages/Schedule/Schedule";
import AnnouncementsHouse from "./pages/Announcements/Announcements";
import Accommodation from "./pages/Residentes/Residentes";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/house-rules" element={<HouseRules />} />
        <Route path="/house-responsibilities" element={<Responsibilities />} />
        <Route path="/house-schedule" element={<ScheduleHouse />} />
        <Route path="/house-announcements" element={<AnnouncementsHouse />} />
        <Route path="/house-residentes" element={<Accommodation />} />

      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
