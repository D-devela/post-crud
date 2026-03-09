import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Write from "./pages/Write";
import Edit from "./pages/Edit";
import Post from "./pages/Post";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
<nav className="border-b bg-white sticky top-0 z-50">
  <div className="max-w-5xl mx-auto flex justify-between items-center py-4 px-4 sm:px-6">

    <Link to="/">
      <h1 className="text-xl sm:text-2xl font-bold">
       GoodNovel
      </h1>
    </Link>

    <Link to="/write">
      <button className="bg-green-600 hover:bg-green-700 text-white px-3 sm:px-4 py-1.5 rounded-full text-sm">
        Write
      </button>
    </Link>

  </div>
</nav>
      {/* PAGE CONTENT */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/write" element={<Write />} />
        <Route path="/edit/:id" element={<Edit />} />
        <Route path="/post/:id" element={<Post />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;