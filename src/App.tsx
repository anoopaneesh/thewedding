import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./components/pages/Home";
import Direction from "./components/pages/Direction";
import Gallery from "./components/pages/Gallery";
import Kalyanam from "./components/pages/Kalyanam";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/directions" element={<Direction />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/marriage" element={<Kalyanam />} />
      </Route>
    </Routes>
  );
}

export default App;
