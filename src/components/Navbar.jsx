import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../services/api";
import { useCart } from "../context/useCart";
import "./Navbar.css";

function Navbar() {
  const [user, setUser] = useState(null);
  const { cartItems } = useCart(); // Lấy cartItems từ Context
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/auth/user/")
      .then((response) => {
        if (response.data.is_authenticated) {
          setUser(response.data.user);
        }
      })
      .catch((error) => console.error("Lỗi lấy thông tin user:", error));
  }, []);

  const handleLogout = () => {
    api
      .post("/auth/logout/")
      .then(() => {
        setUser(null);
        navigate("/login");
        window.location.reload(); // Tải lại để reset Context
      })
      .catch((error) => console.error(error));
  };

  // ... phần return giữ nguyên (không cần sửa gì thêm)
  // Hàm xử lý tìm kiếm
  const handleSearch = (e) => {
    e.preventDefault();
    const query = e.target.elements.search.value;
    if (query.trim()) {
      navigate(`/search?q=${query}`);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom small fixed-top nav-red">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img src="/images/logo.png" alt="logo" />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              {/* Sử dụng NavLink cho menu để tự động thêm class active */}
              <NavLink className="nav-link" to="/library-2">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/library-2">
                Products
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="#">
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/blog">
                Blog
              </NavLink>
            </li>
            {/* THÊM MỚI TẠI ĐÂY */}
            <li className="nav-item">
              <NavLink className="nav-link" to="/library-2">
                Library
              </NavLink>
            </li>
          </ul>

          <div className="ms-auto d-flex align-items-center gap-3">
            {!user ? (
              <div className="me-1 mb-1 mb-lg-0 d-flex flex-column gap-1 flex-md-row">
                <Link to="/register" className="btn btn-danger btn-sm">
                  Sign-up for Free
                </Link>
                <Link to="/login" className="btn btn-warning btn-sm">
                  Login
                </Link>
              </div>
            ) : (
              <div className="dropdown">
                <button
                  className="btn btn-secondary dropdown-toggle"
                  type="button"
                  data-bs-toggle="dropdown"
                >
                  Hi! {user.username}
                </button>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="#">
                      My Profile
                    </Link>
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={handleLogout}>
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}

            {/* ===== FORM TÌM KIẾM ===== */}
            <form
              className="d-flex me-0 ms-0"
              role="search"
              onSubmit={handleSearch}
            >
              <input
                className="form-control form-control-sm me-0"
                type="search"
                placeholder="Tìm kiếm..."
                name="search"
              />
              <button className="btn btn-success btn-sm" type="submit">
                <i className="bi bi-search"></i>
              </button>
            </form>
            {/* ===== KẾT THÚC FORM TÌM KIẾM ===== */}

            <Link to="/cart" className="nav-link cart-wrapper">
              <img src="/images/cart.png" alt="cart" />
              <span className="cart-count">{cartItems}</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
