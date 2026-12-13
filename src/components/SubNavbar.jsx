import { Link } from "react-router-dom";
import "./SubNavbar.css";

function SubNavbar() {
  const navItems = [
    { name: "Mocktest", path: "/mocktest" },
    { name: "Flash card", path: "/flashcard" },
    { name: "Luyện dịch song ngữ", path: "/translation" },
    { name: "Kanji Game", path: "/kanji-game" },
    { name: "Luyện nghe", path: "/listening" },
  ];

  return (
    <div className="sub-navbar-wrapper">
      <div className="sub-navbar-container">
        <nav className="navbar navbar-expand-lg p-0">
          {/* Nút 3 gạch (Chỉ hiện trên mobile) */}
          <button
            className="navbar-toggler mx-auto ms-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#subNavbarNav"
            aria-controls="subNavbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Nội dung Menu */}
          <div className="collapse navbar-collapse" id="subNavbarNav">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-3">
              {navItems.map((item, index) => (
                <li key={index} className="nav-item">
                  <Link to={item.path} className="nav-link sub-navbar-link">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default SubNavbar;
