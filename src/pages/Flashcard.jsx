import { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Blog.css";
import "./Flashcard.css";

function Flashcard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMocktestOpen, setIsMocktestOpen] = useState(true);
  const navigate = useNavigate();

  const [cards, setCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isCorrect, setIsCorrect] = useState(null);
  const [flashcardLists, setFlashcardLists] = useState([]);
  const [selectedList, setSelectedList] = useState(null);
  const [loading, setLoading] = useState(true);

  const controls = useAnimation();

  useEffect(() => {
    api
      .get("/flashcards/")
      .then((res) => {
        setFlashcardLists(res.data);
        if (res.data.length > 0) {
          setSelectedList(res.data[0]);
          setCards(res.data[0].items || []);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const nextCard = () => {
    setInputValue("");
    setIsCorrect(null);
    setIsFlipped(false);
    controls.set({ x: 0, opacity: 1, rotate: 0 });
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handleCheckAnswer = (e) => {
    e.preventDefault();
    if (!inputValue.trim() || cards.length === 0) return;
    const currentCard = cards[currentIndex];
    const isMatch =
      inputValue.trim().toLowerCase() === currentCard.meaning.toLowerCase();
    if (isMatch) {
      setIsCorrect(true);
      setTimeout(() => {
        controls
          .start({ x: 500, opacity: 0, transition: { duration: 0.5 } })
          .then(() => nextCard());
      }, 300);
    } else {
      setIsCorrect(false);
      controls.start({
        x: [-10, 10, -10, 10, 0],
        transition: { duration: 0.4 },
      });
    }
  };

  const shuffleCards = (e) => {
    e.stopPropagation();
    const shuffled = [...cards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const markAsKnown = (e) => {
    e.stopPropagation();
    const newCards = cards.filter((_, index) => index !== currentIndex);
    if (newCards.length === 0) {
      alert("Bạn đã thuộc tất cả các thẻ trong bộ này!");
      setCards(selectedList?.items || []);
      setCurrentIndex(0);
    } else {
      setCards(newCards);
      setCurrentIndex(0);
    }
    setInputValue("");
    setIsCorrect(null);
    setIsFlipped(false);
  };

  return (
    <div className="blog-layout">
      <div className="blog-sidebar-placeholder d-none d-lg-block">
        <div className="bg-light rounded-3 w-100 h-100 opacity-25"></div>
      </div>

      {/* === SIDEBAR === */}
      <div className={`blog-sidebar ${isSidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header sticky-top bg-white pt-2 pb-3 border-bottom">
          <div className="d-flex justify-content-between align-items-center px-3">
            <h5 className="fw-bold m-0 text-truncate">Danh mục</h5>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => setIsSidebarOpen(false)}
              title="Đóng danh mục"
            >
              <i className="bi bi-chevron-left"></i>
            </button>
          </div>
        </div>

        <div className="pt-3 px-2">
          <div className="mb-3">
            <div
              className="fw-bold text-dark mb-2 d-flex align-items-center justify-content-between cursor-pointer"
              onClick={() => setIsMocktestOpen(!isMocktestOpen)}
              style={{ cursor: "pointer" }}
            >
              <div>
                <i className="bi bi-folder2-open me-2 text-warning"></i>{" "}
                Mocktest
              </div>
              <i
                className={`bi ${isMocktestOpen ? "bi-chevron-up" : "bi-chevron-down"} fs-6 text-muted`}
              ></i>
            </div>
            {isMocktestOpen && (
              <ul className="list-unstyled ms-3 border-start border-2 border-light ps-2 mb-0">
                <li className="mb-1">
                  <Link
                    to="/vocab-test"
                    className="text-decoration-none d-block py-1 px-2 rounded text-secondary hover-bg-light"
                  >
                    Từ vựng
                  </Link>
                </li>
                <li className="mb-1">
                  <Link
                    to="/grammar-test"
                    className="text-decoration-none d-block py-1 px-2 rounded text-secondary hover-bg-light"
                  >
                    Ngữ pháp
                  </Link>
                </li>
                <li className="mb-1">
                  <Link
                    to="/reading-test"
                    className="text-decoration-none d-block py-1 px-2 rounded text-secondary hover-bg-light"
                  >
                    Đọc hiểu
                  </Link>
                </li>
                <li className="mb-1">
                  <Link
                    to="/listening"
                    className="text-decoration-none d-block py-1 px-2 rounded text-secondary hover-bg-light"
                  >
                    Nghe hiểu
                  </Link>
                </li>
              </ul>
            )}
          </div>

          <ul className="list-unstyled border-top pt-3">
            <li className="mb-2">
              <Link
                to="/flashcard"
                className="text-decoration-none text-warning fw-bold d-flex align-items-center py-1 px-2 rounded"
              >
                <i className="bi bi-card-image me-2"></i> Flash card
              </Link>
            </li>
            <li className="mb-2">
              <Link
                to="/translation"
                className="text-decoration-none text-dark d-flex align-items-center py-1 px-2 rounded hover-bg-light"
              >
                <i className="bi bi-translate me-2"></i> Luyện dịch song ngữ
              </Link>
            </li>
            <li className="mb-2">
              <Link
                to="/kanji-game"
                className="text-decoration-none text-dark d-flex align-items-center py-1 px-2 rounded hover-bg-light"
              >
                <i className="bi bi-pencil-square me-2"></i> Kanji Game
              </Link>
            </li>
          </ul>
        </div>

        {/* 3. PHÙ HỢP VỚI BẠN */}
        <div className="mt-4 border-top pt-3 px-3">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h6 className="fw-bold m-0">Phù hợp với bạn</h6>
            {/* Nút thêm list: Đổi sang viền xanh */}
            <button
              className="btn btn-sm btn-outline-success"
              onClick={() => navigate("/flashcard-create")}
              title="Tạo bộ thẻ mới"
            >
              <i className="bi bi-plus-lg"></i>
            </button>
          </div>
          <ul className="list-unstyled mb-0">
            {flashcardLists.map((list) => (
              <li
                key={list.id}
                className={`mb-3 p-2 rounded blog-sidebar-item position-relative ${
                  selectedList?.id === list.id ? "border border-success" : ""
                }`}
                onClick={() => {
                  setSelectedList(list);
                  setCards(list.items || []);
                  setCurrentIndex(0);
                }}
                style={{ cursor: "pointer" }}
              >
                <div className="d-flex gap-2 align-items-start">
                  {/* Ảnh đại diện */}
                  <img
                    src={
                      list.ImageURL
                        ? `http://localhost:8000${list.ImageURL}`
                        : "/images/logo.png"
                    }
                    alt={list.title}
                    className="rounded flashcard-sidebar-img"
                  />

                  {/* Tên list và thông tin - BỎ gạch chân ở đây */}
                  <div className="flex-grow-1">
                    <h6 className="mb-1 flashcard-sidebar-title">
                      {list.title}
                    </h6>
                    <small className="text-muted flashcard-sidebar-date">
                      {list.user_name || "Ẩn danh"} · {list.items?.length || 0}{" "}
                      thẻ
                    </small>
                  </div>

                  {/* Icon sửa */}
                  <div className="d-flex flex-column gap-1">
                    <button
                      className="btn btn-sm p-0 border-0 bg-transparent text-secondary action-icon"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/flashcard-edit/${list.id}`);
                      }}
                      title="Sửa bộ thẻ"
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* === NỘI DUNG CHÍNH === */}
      <div className="blog-content">
        {!isSidebarOpen && (
          <div className="d-lg-none mb-3">
            <button
              className="btn glass-btn btn-sm d-flex align-items-center"
              onClick={() => setIsSidebarOpen(true)}
            >
              <i className="bi bi-list fs-5 me-2"></i> Mở danh mục
            </button>
          </div>
        )}
        {!isSidebarOpen && (
          <div className="floating-toggle-btn d-none d-lg-block">
            <button
              className="btn d-flex align-items-center justify-content-center shadow-sm"
              onClick={() => setIsSidebarOpen(true)}
            >
              <i className="bi bi-list fs-5"></i>
            </button>
          </div>
        )}

        <div className="flashcard-wrapper">
          <div className="text-center py-3 text-muted fw-bold">
            {cards.length > 0
              ? `${currentIndex + 1} / ${cards.length}`
              : "0 / 0"}
          </div>

          {loading ? (
            <div className="text-center mt-5">Đang tải dữ liệu...</div>
          ) : cards.length === 0 ? (
            <div className="text-center mt-5 text-muted">
              Bộ thẻ này chưa có thẻ nào.
            </div>
          ) : (
            <div className="flashcard-container">
              <motion.div animate={controls} className="flashcard-main-motion">
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, stiffness: 260, damping: 20 }}
                  className="flashcard-inner"
                >
                  {/* MẶT TRƯỚC */}
                  <div
                    className="flashcard-front"
                    onClick={() => setIsFlipped(true)}
                  >
                    <div className="flashcard-front-content">
                      <img
                        src="/images/logo.png"
                        alt="Logo"
                        className="flashcard-logo mb-3"
                      />
                      <div className="bg-success-subtle rounded-5 bg-opacity-50 text-center kanji-box">
                        <h1 className="display-4 fw-bold mb-0 text-dark">
                          {cards[currentIndex].word}
                        </h1>
                      </div>
                    </div>
                    <div className="d-flex w-100 mt-auto border-top">
                      <button
                        onClick={shuffleCards}
                        className="btn bg-transparent flex-fill fw-bold py-3 rounded-0 border-0 border-end text-secondary custom-btn-hover"
                      >
                        <i className="bi bi-shuffle me-2"></i> Xáo trộn
                      </button>
                      <button
                        onClick={markAsKnown}
                        className="btn bg-transparent flex-fill fw-bold py-3 rounded-0 border-0 text-secondary custom-btn-hover"
                      >
                        <i className="bi bi-check-circle me-2"></i> Đã thuộc
                      </button>
                    </div>
                  </div>

                  {/* MẶT SAU */}
                  <div
                    className="flashcard-back"
                    onClick={() => setIsFlipped(false)}
                  >
                    <div className="text-center mb-2">
                      <img
                        src="/images/logo.png"
                        alt="Logo"
                        className="flashcard-logo flashcard-logo-small mb-3"
                      />
                    </div>
                    <div className="bg-success-subtle text-center p-2 rounded-3 mb-3">
                      <h3 className="fw-bold text-dark m-0">
                        {cards[currentIndex].meaning}
                      </h3>
                    </div>
                    <div className="bg-warning-subtle p-2 rounded-3 mb-2">
                      <small className="fw-bold text-warning-emphasis">
                        CÁCH DÙNG:
                      </small>
                      <p className="small mb-0 text-secondary">
                        {cards[currentIndex].usage}
                      </p>
                    </div>
                    <div className="bg-primary-subtle p-2 rounded-3">
                      <small className="fw-bold text-primary-emphasis">
                        VÍ DỤ:
                      </small>
                      <p className="small mb-0 text-secondary flashcard-example">
                        {cards[currentIndex].example}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          )}
        </div>

        {cards.length > 0 && (
          <div className="flashcard-input-wrapper">
            <form
              onSubmit={handleCheckAnswer}
              className="d-flex flex-column align-items-center gap-3"
            >
              <input
                type="text"
                className={`form-control form-control-lg text-center rounded-3 border flashcard-input ${isCorrect === true ? "is-valid" : isCorrect === false ? "is-invalid" : ""}`}
                placeholder="Nhập đáp án"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isCorrect === true}
              />
              <button
                type="submit"
                className={`btn fw-bold py-1 rounded-3 flashcard-check-btn ${isCorrect === true ? "btn-success" : isCorrect === false ? "btn-danger" : "btn-warning"}`}
                disabled={isCorrect === true}
              >
                Check
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default Flashcard;
