import { Outlet } from "react-router-dom";
import { Header } from "../screens/Desktop/Header";
import Footer from "../screens/Desktop/Footer";

export default function PublicLayout() {
  return (
    <div className="bg-white flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
