import { BrowserRouter, Route, Routes } from "react-router-dom";

import AdminDash from "./admin/AdminDash";
import Product from "./admin/pages/Product";
import Home from "./pages/Home/Home";

function App() {
  return (
    <main className=" bg-black">
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />}></Route>

          {/* Admin routes */}
          <Route path="/admin" element={<AdminDash />}>
            <Route index element={<h1>Admin Dashboard</h1>} />

            <Route path="products" element={<Product />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </main>
  );
}

export default App;
