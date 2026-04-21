import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Detail from './pages/Detail';
import AddBook from './pages/AddBook';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#f6f5f3] font-sans text-gray-900">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detail/:id" element={<Detail />} />
          <Route path="/add-book" element={<AddBook />} />
        </Routes>

        <footer className="mt-auto border-t border-gray-200 bg-white">
          <div className="mx-auto flex w-full flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 xl:px-10">
            <div className="flex items-center gap-2 text-xl font-bold font-serif">
              <span className="text-black">BookHaven</span>
            </div>
            <p className="text-center text-sm text-gray-500 lg:text-left">
              © 2024 BookHaven. Nơi lưu giữ những cuốn sách hay.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-medium lg:justify-end">
              <a href="#" className="hover:text-black">
                Về chúng tôi
              </a>
              <a href="#" className="hover:text-black">
                Chính sách bảo mật
              </a>
              <a href="#" className="hover:text-black">
                Liên hệ
              </a>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
