import { Routes, Route } from "react-router-dom";
import CategoryScreen from "./customer/CategoryScreen";
import ItemGridScreen from "./customer/ItemGridScreen";
import CustomizeScreen from "./customer/CustomizeScreen";
import ReviewScreen from "./customer/ReviewScreen";
import MenuEditor from "./admin/MenuEditor";
import Availability from "./admin/Availability";

export default function App() {
  return (
    <Routes>
      {/* Customer flow */}
      <Route path="/" element={<CategoryScreen />} />
      <Route path="/category/:category" element={<ItemGridScreen />} />
      <Route path="/customize/:itemId" element={<CustomizeScreen />} />
      <Route path="/review" element={<ReviewScreen />} />
      {/* Staff */}
      <Route path="/admin" element={<MenuEditor />} />
      <Route path="/admin/availability" element={<Availability />} />
    </Routes>
  );
}
