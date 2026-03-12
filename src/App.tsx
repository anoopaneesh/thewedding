import { Route, Routes, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout";
// import Home from "./components/pages/Home";
import Direction from "./components/pages/Direction";
// import Gallery from "./components/pages/Gallery";
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/directions" element={<Direction />} />
        <Route path="*" element={<Navigate to="/directions" replace />} />
        {/* <Route path="/" element={<Home />} /> */}
        {/* <Route path="/gallery" element={<Gallery />} /> */}
      </Route>
    </Routes>
  );
}

export default App;
