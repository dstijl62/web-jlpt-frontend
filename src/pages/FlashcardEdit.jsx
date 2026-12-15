import { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import "./Blog.css";
import "./Flashcard.css";

function FlashcardEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMocktestOpen, setIsMocktestOpen] = useState(true);
  const controls = useAnimation();

  const [newListTitle, setNewListTitle] = useState("");
  const [newItems, setNewItems] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [coverImage, setCoverImage] = useState(null);
  const [loading, setLoading] = useState(true);

  // Lấy dữ liệu bộ thẻ cần sửa
  useEffect(() => {
    api
      .get(`/flashcards/${id}/`)
      .then((res) => {
        setNewListTitle(res.data.title);
        setNewItems(
          res.data.items || [{ word: "", meaning: "", usage: "", example: "" }],
        );
        setLoading(false);
      })
      .catch((err) => {
        alert("Lỗi tải dữ liệu: " + err.message);
        navigate("/flashcard");
      });
  }, [id, navigate]);

  const currentCard = newItems[currentIndex] || {};

  const handleNewItemChange = (field, value) => {
    const updated = [...newItems];
    updated[currentIndex][field] = value;
    setNewItems(updated);
  };

  const handleAddNewItem = () => {
    setNewItems([
      ...newItems,
      { word: "", reading: "", meaning: "", usage: "", example: "" },
    ]);
    setCurrentIndex(newItems.length);
    setIsFlipped(false);
  };

  const handlePrevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleNextCard = () => {
    if (currentIndex < newItems.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const handleSaveList = (e) => {
    e.preventDefault();
    if (!newListTitle.trim()) {
      alert("Vui lòng nhập tên bộ thẻ!");
      return;
    }
    const validItems = newItems.filter(
      (item) => item.word.trim() && item.meaning.trim(),
    );
    if (validItems.length === 0) {
      alert("Vui lòng nhập ít nhất 1 thẻ!");
      return;
    }

    const formData = new FormData();
    formData.append("list_id", id); // Gửi ID để báo là đang sửa
    formData.append("title", newListTitle);
    formData.append("items", JSON.stringify(validItems));
    if (coverImage) {
      formData.append("image", coverImage);
    }

    setIsSaving(true);
    api
      .post("/flashcards/create/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => {
        alert("Cập nhật bộ thẻ thành công!");
        navigate("/flashcard");
      })
      .catch((err) => {
        alert("Lỗi: " + (err.response?.data?.message || err.message));
      })
      .finally(() => setIsSaving(false));
  };

  if (loading)
    return <div className="text-center mt-5">Đang tải dữ liệu...</div>;
  const handleDeleteList = () => {
    if (
      window.confirm(
        "Bạn có chắc chắn muốn xóa toàn bộ thẻ này không? Hành động này không thể hoàn tác!",
      )
    ) {
      api
        .delete(`/flashcards/delete/${id}/`)
        .then(() => {
          alert("Đã xóa bộ thẻ!");
          navigate("/flashcard");
        })
        .catch((err) => {
          alert("Lỗi khi xóa: " + (err.response?.data?.message || err.message));
        });
    }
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
              className="btn btn-sm btn-outline-success"
              onClick={() => setIsSidebarOpen(false)}
              title="Đóng danh mục"
            >
              <i className="bi bi-list"></i>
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
            {currentIndex + 1} / {newItems.length}
          </div>

          <div className="flashcard-container">
            <motion.div animate={controls} className="flashcard-main-motion">
              <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, stiffness: 260, damping: 20 }}
                className="flashcard-inner"
              >
                {/* MẶT TRƯỚC (Nhập từ Kanji) */}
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
                      <input
                        type="text"
                        className="form-control text-center fw-bold bg-transparent border-0 fs-2"
                        placeholder="Nhập từ Kanji..."
                        value={currentCard.word}
                        onChange={(e) =>
                          handleNewItemChange("word", e.target.value)
                        }
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  </div>
                  <div className="d-flex w-100 mt-auto border-top">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrevCard();
                      }}
                      className="btn bg-transparent flex-fill fw-bold py-3 rounded-0 border-0 border-end text-secondary custom-btn-hover"
                      disabled={currentIndex === 0}
                    >
                      Thẻ trước
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddNewItem();
                      }}
                      className="btn bg-transparent flex-fill fw-bold py-3 rounded-0 border-0 text-primary custom-btn-hover"
                    >
                      + Thêm thẻ
                    </button>
                  </div>
                </div>

                {/* MẶT SAU (Nhập nghĩa, cách dùng, ví dụ) */}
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
                    <input
                      type="text"
                      className="form-control text-center fw-bold bg-transparent border-0"
                      placeholder="Nhập nghĩa tiếng Việt..."
                      value={currentCard.meaning}
                      onChange={(e) =>
                        handleNewItemChange("meaning", e.target.value)
                      }
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                  <div className="bg-warning-subtle p-2 rounded-3 mb-2">
                    <small className="fw-bold text-warning-emphasis">
                      CÁCH DÙNG:
                    </small>
                    <textarea
                      className="form-control bg-transparent border-0 p-0 small"
                      rows="2"
                      placeholder="Nhập cách dùng..."
                      value={currentCard.usage}
                      onChange={(e) =>
                        handleNewItemChange("usage", e.target.value)
                      }
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                  <div className="bg-primary-subtle p-2 rounded-3">
                    <small className="fw-bold text-primary-emphasis">
                      VÍ DỤ:
                    </small>
                    <textarea
                      className="form-control bg-transparent border-0 p-0 small"
                      rows="2"
                      placeholder="Nhập ví dụ..."
                      value={currentCard.example}
                      onChange={(e) =>
                        handleNewItemChange("example", e.target.value)
                      }
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                  <div className="d-flex justify-content-between mt-3">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrevCard();
                      }}
                      disabled={currentIndex === 0}
                    >
                      Thẻ trước
                    </button>
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNextCard();
                      }}
                      disabled={currentIndex === newItems.length - 1}
                    >
                      Thẻ tiếp
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* === KHUNG NHẬP TÊN BỘ THẺ, ẢNH ĐẠI DIỆN VÀ NÚT LƯU === */}
        <div className="flashcard-input-wrapper">
          <div className="d-flex flex-column align-items-center gap-3">
            <div className="w-100" style={{ maxWidth: "400px" }}>
              <label className="form-label fw-bold small">
                Ảnh đại diện bộ thẻ (tùy chọn)
              </label>
              <input
                type="file"
                className="form-control"
                accept="image/*"
                onChange={(e) => setCoverImage(e.target.files[0])}
              />
            </div>

            <input
              type="text"
              className="form-control form-control-lg text-center rounded-3 border flashcard-input"
              placeholder="Nhập tên bộ thẻ"
              value={newListTitle}
              onChange={(e) => setNewListTitle(e.target.value)}
            />

            {/* Nút Lưu và Hủy */}
            <div className="d-flex gap-2 w-100 justify-content-center">
              <button
                onClick={handleSaveList}
                className="btn fw-bold py-1 rounded-3 flashcard-check-btn btn-warning"
                disabled={isSaving}
              >
                {isSaving ? "Đang lưu..." : "Lưu thay đổi"}
              </button>
              <button
                onClick={() => navigate("/flashcard")}
                className="btn fw-bold py-1 rounded-3 flashcard-check-btn btn-secondary"
              >
                Hủy
              </button>
            </div>

            {/* Nút Xóa bộ thẻ (chỉ hiện ở trang Edit) */}
            <button
              onClick={handleDeleteList}
              className="btn btn-outline-danger w-100 mt-2"
              style={{ maxWidth: "250px" }}
            >
              <i className="bi bi-trash me-2"></i> Xóa bộ thẻ này
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FlashcardEdit;
