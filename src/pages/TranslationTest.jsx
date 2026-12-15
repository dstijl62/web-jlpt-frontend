import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../services/api";
import "./Mocktest.css";

function TranslationTest() {
  // State cho Sidebar
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMocktestOpen, setIsMocktestOpen] = useState(true);
  const location = useLocation();

  // State cho Chức năng 1 (Nhập liệu)
  const [newDirection, setNewDirection] = useState("VJ");
  const [newSource, setNewSource] = useState("");
  const [newTranslation, setNewTranslation] = useState("");
  const [newAnswer, setNewAnswer] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  // State cho Chức năng 2 (Làm bài)
  const [practiceList, setPracticeList] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [loading, setLoading] = useState(true);

  // Gọi API lấy danh sách câu hỏi có sẵn
  useEffect(() => {
    api
      .get("/translations/")
      .then((res) => {
        setPracticeList(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Hàm lưu câu dịch mới (Chức năng 1)
  const handleSave = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage("");

    api
      .post("/translations/create/", {
        direction: newDirection,
        source_text: newSource,
        user_translation: newTranslation,
        correct_answer: newAnswer,
      })
      .then((res) => {
        setMessage("Lưu thành công!");
        setNewSource("");
        setNewTranslation("");
        setNewAnswer("");
        return api.get("/translations/"); // Tải lại danh sách
      })
      .then((res) => setPracticeList(res.data))
      .catch((err) => {
        // Hiển thị lỗi từ Backend (nếu có, ví dụ: quá 500 ký tự, spam)
        if (err.response && err.response.data && err.response.data.message) {
          setMessage("Lỗi: " + err.response.data.message);
        } else {
          setMessage("Có lỗi xảy ra, vui lòng đăng nhập.");
        }
        console.error(err);
      })
      .finally(() => setIsSaving(false));
  };

  return (
    <div className="mocktest-layout">
      {/* Nút mở danh mục (Mobile/PC) */}
      {!isSidebarOpen && (
        <div
          className="d-none d-md-block"
          style={{ position: "fixed", top: "90px", left: "20px", zIndex: 1000 }}
        >
          <button
            className="btn glass-btn d-flex align-items-center"
            onClick={() => setIsSidebarOpen(true)}
          >
            <i className="bi bi-list fs-5 me-2"></i> Mở danh mục
          </button>
        </div>
      )}

      {/* === THANH SIDEBAR BÊN TRÁI === */}
      <div className={`mocktest-sidebar ${isSidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header sticky-top bg-white pt-2 pb-3 border-bottom">
          <div className="d-flex justify-content-between align-items-center px-2">
            <h5 className="fw-bold m-0 text-truncate">MENU</h5>
            <button
              className="btn btn-sm btn-light border"
              onClick={() => setIsSidebarOpen(false)}
            >
              <i className="bi bi-x-lg"></i>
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
                    className={`text-decoration-none d-block py-1 px-2 rounded ${location.pathname === "/vocab-test" ? "bg-warning-subtle text-warning fw-bold" : "text-secondary hover-bg-light"}`}
                  >
                    Từ vựng
                  </Link>
                </li>
                <li className="mb-1">
                  <Link
                    to="/grammar-test"
                    className={`text-decoration-none d-block py-1 px-2 rounded ${location.pathname === "/grammar-test" ? "bg-warning-subtle text-warning fw-bold" : "text-secondary hover-bg-light"}`}
                  >
                    Ngữ pháp
                  </Link>
                </li>
                <li className="mb-1">
                  <Link
                    to="/reading-test"
                    className={`text-decoration-none d-block py-1 px-2 rounded ${location.pathname === "/reading-test" ? "bg-warning-subtle text-warning fw-bold" : "text-secondary hover-bg-light"}`}
                  >
                    Đọc hiểu
                  </Link>
                </li>
                <li className="mb-1">
                  <Link
                    to="/listening"
                    className={`text-decoration-none d-block py-1 px-2 rounded ${location.pathname === "/listening" ? "bg-warning-subtle text-warning fw-bold" : "text-secondary hover-bg-light"}`}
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
                to="/translation"
                className="text-decoration-none text-warning fw-bold d-flex align-items-center py-1 px-2 rounded"
              >
                <i className="bi bi-translate me-2"></i> Luyện dịch song ngữ
              </Link>
            </li>
            <li className="mb-2">
              <Link
                to="/flashcard"
                className="text-decoration-none text-dark d-flex align-items-center py-1 px-2 rounded hover-bg-light"
              >
                <i className="bi bi-card-image me-2"></i> Flash card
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

      {/* === PHẦN NỘI DUNG BÊN PHẢI === */}
      <div className="mocktest-content">
        {!isSidebarOpen && (
          <div className="d-md-none mb-3">
            <button
              className="btn glass-btn btn-sm d-flex align-items-center"
              onClick={() => setIsSidebarOpen(true)}
            >
              <i className="bi bi-list fs-5 me-2"></i> Mở danh mục
            </button>
          </div>
        )}

        {/* Thanh tiêu đề */}
        <div className="d-flex justify-content-center align-items-center mb-4 p-3 bg-white rounded-4 custom-card-shadow content-header">
          <h4 className="fw-bold m-0 text-center text-primary">
            <i className="bi bi-translate me-2"></i> Luyện dịch song ngữ
          </h4>
        </div>

        {/* === CHỨC NĂNG 1: NHẬP LIỆU === */}
        <div className="card custom-card-shadow border-0 rounded-4 p-4 mb-4">
          <h5 className="fw-bold mb-3">Thêm câu dịch mới</h5>
          {message && (
            <div
              className={`alert ${message.includes("Lỗi") ? "alert-danger" : "alert-success"}`}
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSave}>
            <div className="row mb-3">
              <div className="col-md-6">
                <label className="form-label">Hướng dịch</label>
                <select
                  className="form-select"
                  value={newDirection}
                  onChange={(e) => setNewDirection(e.target.value)}
                >
                  <option value="VJ">Việt sang Nhật</option>
                  <option value="JV">Nhật sang Việt</option>
                </select>
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Câu đề bài (Nguồn)</label>
              <textarea
                className="form-control"
                rows="2"
                value={newSource}
                onChange={(e) => setNewSource(e.target.value)}
                maxLength={500}
                required
              />
              <small className="text-muted">{newSource.length}/500 ký tự</small>
            </div>

            <div className="mb-3">
              <label className="form-label">
                Bản dịch của bạn (Có thể để trống)
              </label>
              <textarea
                className="form-control"
                rows="2"
                value={newTranslation}
                onChange={(e) => setNewTranslation(e.target.value)}
                maxLength={500}
              />
              <small className="text-muted">
                {newTranslation.length}/500 ký tự
              </small>{" "}
              {/* ĐÃ SỬA */}
            </div>

            <div className="mb-3">
              <label className="form-label">Đáp án chuẩn</label>
              <textarea
                className="form-control"
                rows="2"
                value={newAnswer}
                onChange={(e) => setNewAnswer(e.target.value)}
                maxLength={500}
                required
              />
              <small className="text-muted">{newAnswer.length}/500 ký tự</small>{" "}
              {/* ĐÃ SỬA */}
            </div>

            <button
              type="submit"
              className="btn btn-success"
              disabled={isSaving}
            >
              {isSaving ? "Đang lưu..." : "Lưu câu dịch"}
            </button>
          </form>
        </div>

        {/* === CHỨC NĂNG 2: LUYỆN DỊCH === */}
        <div className="card custom-card-shadow border-0 rounded-4 p-4">
          <h5 className="fw-bold mb-3">Luyện dịch câu có sẵn</h5>

          {loading ? (
            <p>Đang tải dữ liệu...</p>
          ) : practiceList.length === 0 ? (
            <p className="text-muted">Chưa có câu hỏi nào. Hãy thêm ở trên!</p>
          ) : (
            <div>
              {/* Hiển thị câu hỏi hiện tại */}
              <div className="mb-4 p-3 bg-light rounded border">
                <span className="badge bg-warning text-dark me-2">
                  {practiceList[currentQuestionIndex].direction === "VJ"
                    ? "Việt → Nhật"
                    : "Nhật → Việt"}
                </span>
                <p className="fs-5 mb-0 mt-2">
                  {practiceList[currentQuestionIndex].source_text}
                </p>
              </div>

              {/* Khung nhập câu dịch của user */}
              <div className="mb-3">
                <label className="form-label">Nhập bản dịch của bạn:</label>
                <textarea
                  className="form-control"
                  rows="2"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  maxLength={500}
                />
                <small className="text-muted">
                  {userInput.length}/500 ký tự
                </small>{" "}
                {/* ĐÃ SỬA */}
              </div>

              {/* Nút Ẩn/Hiện đáp án */}
              <button
                className="btn btn-outline-primary mb-3"
                onClick={() => setShowAnswer(!showAnswer)}
              >
                {showAnswer ? "Ẩn đáp án" : "Xem đáp án"}
              </button>

              {showAnswer && (
                <div className="p-3 bg-success-subtle rounded border border-success mb-4">
                  <p className="mb-0 fw-bold">
                    Đáp án: {practiceList[currentQuestionIndex].correct_answer}
                  </p>
                </div>
              )}

              {/* Điều hướng câu hỏi */}
              <div className="d-flex gap-2">
                <button
                  className="btn btn-secondary"
                  disabled={currentQuestionIndex === 0}
                  onClick={() => {
                    setCurrentQuestionIndex((prev) => prev - 1);
                    setShowAnswer(false);
                    setUserInput("");
                  }}
                >
                  Câu trước
                </button>
                <button
                  className="btn btn-primary"
                  disabled={currentQuestionIndex === practiceList.length - 1}
                  onClick={() => {
                    setCurrentQuestionIndex((prev) => prev + 1);
                    setShowAnswer(false);
                    setUserInput("");
                  }}
                >
                  Câu tiếp theo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TranslationTest;
