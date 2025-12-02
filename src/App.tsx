import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ContactUs } from "./screens/Desktop/Contact";
import { HomePage } from "./pages/HomePage";
import BabyShootMenu from "./pages/menu_pages/BabyShootMenu";
import WeddingShootMenu from "./pages/menu_pages/WeddingShootMenu";
import BirthdayShootMenu from "./pages/menu_pages/BirthdayShootMenu";
import MaternityShootMenu from "./pages/menu_pages/MaternityShootMenu";
import ModelShootMenu from "./pages/menu_pages/ModelShootMenu";
import NewBornShootMenu from "./pages/menu_pages/Newbornbaby";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import { Header } from "./screens/Desktop/Header";
import Footer from "./screens/Desktop/Footer";
import { useContent } from "./hooks/useContent";
import ApertureLoader from "./components/Loader";
import FilmStripLoader from "./components/Loader";
import CameraFlashLoader from "./components/Loader";
import PublicLayout from "./components/PublicLayout";

function App() {
  const { loading } = useContent();

  return (
    <>
      <CameraFlashLoader isLoading={loading} />

      <Router>
        <Routes>

          <Route path="/admin/login" element={<AdminLogin />} />

          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          {/* Public Website Pages (Public Layout) */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/babyshootmenu" element={<BabyShootMenu />} />
            <Route path="/weddingshootmenu" element={<WeddingShootMenu />} />
            <Route path="/birthdayshootmenu" element={<BirthdayShootMenu />} />
            <Route path="/maternityshootmenu" element={<MaternityShootMenu />} />
            <Route path="/modelshootmenu" element={<ModelShootMenu />} />
            <Route path="/newbornmenu" element={<NewBornShootMenu />} />
          </Route>

        </Routes>
      </Router>
    </>
  );
}

export default App;


