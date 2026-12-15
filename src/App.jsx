import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Cart from "./pages/Cart"; // Import Cart
import ProductDetail from "./pages/ProductDetail"; // Import trang chi tiết
import Search from "./pages/Search"; // Import trang Search
import Category from "./pages/Category"; // Import trang Category
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";
import Library from "./pages/Library";
import Library2 from "./pages/Library-2"; // Thêm import này
import Mocktest from "./pages/Mocktest";
import Listening from "./pages/Listening";
import VocabTest from "./pages/VocabTest";
import GrammarTest from "./pages/GrammarTest";
import ReadingTest from "./pages/ReadingTest";
import TranslationTest from "./pages/TranslationTest";
import Flashcard from "./pages/Flashcard";
import FlashcardCreate from "./pages/FlashcardCreate";
import FlashcardEdit from "./pages/FlashcardEdit";
import Blog from "./pages/Blog";
import "./App.css";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} /> {/* Sử dụng Cart */}
          <Route path="/view_detail" element={<ProductDetail />} />
          <Route path="/search" element={<Search />} />
          <Route path="/category" element={<Category />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/register" element={<Register />} />
          <Route path="/library" element={<Library />} />
          <Route path="/library-2" element={<Library2 />} />
          <Route path="/mocktest" element={<Mocktest />} />
          <Route path="/listening" element={<Listening />} />
          <Route path="/vocab-test" element={<VocabTest />} />
          <Route path="/grammar-test" element={<GrammarTest />} />
          <Route path="/reading-test" element={<ReadingTest />} />
          <Route path="/translation" element={<TranslationTest />} />
          <Route path="/flashcard" element={<Flashcard />} />
          <Route path="/flashcard-create" element={<FlashcardCreate />} />
          <Route path="/flashcard-edit/:id" element={<FlashcardEdit />} />
          <Route path="/blog" element={<Blog />} />
          {/* Thay thế dòng cũ */}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
