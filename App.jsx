import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import CreateItem from "./pages/CreateItem";
import ViewItems from "./pages/ViewItems";
import SingleItem from "./pages/SingleItem";
import EditItem from "./pages/EditItem";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateItem />} />
        <Route path="/items" element={<ViewItems />} />
        <Route path="/items/:id" element={<SingleItem />} />
        <Route path="/edit/:id" element={<EditItem />} />
      </Routes>
    </>
  );
}

export default App;