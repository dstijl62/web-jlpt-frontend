import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../services/api";
import "./Mocktest.css";

function ReadingTest() {
  const [activeTest, setActiveTest] = useState(1);
  const [answers, setAnswers] = useState({});
  const [explanations, setExplanations] = useState({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMocktestOpen, setIsMocktestOpen] = useState(true);

  const [testsList, setTestsList] = useState([]);
  const [currentMondais, setCurrentMondais] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation(); // Dùng để xác định menu nào đang active

  useEffect(() => {
    // 1. SỬA API ENDPOINT THÀNH /reading/
    api
      .get("/reading/")
      .then((response) => {
        setTestsList(response.data);
        setLoading(false);
        if (response.data.length > 0) {
          setActiveTest(response.data[0].id);
        }
      })
      .catch((error) => {
        console.error("Lỗi lấy dữ liệu Reading:", error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (testsList.length > 0) {
      const currentTest = testsList.find((t) => t.id === activeTest);
      if (currentTest && currentTest.mondais) {
        setCurrentMondais(currentTest.mondais);
      } else {
        setCurrentMondais([]);
      }
    }
  }, [activeTest, testsList]);

  const handleSelectAnswer = (questionId, optionId) => {
    setAnswers({ ...answers, [questionId]: optionId });
  };

  const toggleExplanation = (questionId) => {
    setExplanations({
      ...explanations,
      [questionId]: !explanations[questionId],
    });
  };

  return (
    <div className="mocktest-layout">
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
                    <i className="bi bi-journal-text me-2"></i> Từ vựng
                  </Link>
                </li>
                <li className="mb-1">
                  <Link
                    to="/grammar-test"
                    className={`text-decoration-none d-block py-1 px-2 rounded ${location.pathname === "/grammar-test" ? "bg-warning-subtle text-warning fw-bold" : "text-secondary hover-bg-light"}`}
                  >
                    <i className="bi bi-book me-2"></i> Ngữ pháp
                  </Link>
                </li>
                <li className="mb-1">
                  <Link
                    to="/reading-test"
                    className={`text-decoration-none d-block py-1 px-2 rounded ${location.pathname === "/reading-test" ? "bg-warning-subtle text-warning fw-bold" : "text-secondary hover-bg-light"}`}
                  >
                    <i className="bi bi-file-text me-2"></i> Đọc hiểu
                  </Link>
                </li>
                <li className="mb-1">
                  <Link
                    to="/listening"
                    className={`text-decoration-none d-block py-1 px-2 rounded ${location.pathname === "/listening" ? "bg-warning-subtle text-warning fw-bold" : "text-secondary hover-bg-light"}`}
                  >
                    <i className="bi bi-headphones me-2"></i> Nghe hiểu
                  </Link>
                </li>
              </ul>
            )}
          </div>

          <ul className="list-unstyled border-top pt-3">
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

        {/* 2. SỬA TIÊU ĐỀ THÀNH ĐỌC HIỂU */}
        <div className="d-flex justify-content-center align-items-center mb-4 p-3 bg-white rounded-4 custom-card-shadow content-header">
          <h4 className="fw-bold m-0 text-center text-primary">
            <i className="bi bi-file-text me-2"></i>
            Đọc hiểu -{" "}
            {testsList.find((t) => t.id === activeTest)?.title || "Chưa có đề"}
          </h4>
        </div>

        {/* Khung chứa câu hỏi */}
        <div className="card custom-card-shadow border-0 rounded-4 p-4 p-md-5 bg-white">
          {loading ? (
            <div className="text-center">Đang tải câu hỏi...</div>
          ) : currentMondais.length === 0 ? (
            <div className="text-center text-muted">
              Chưa có câu hỏi nào cho bài test này.
            </div>
          ) : (
            currentMondais.map((mondai) => (
              <div key={mondai.id} className="mb-5">
                <p className="mb-4 border-bottom pb-2 fs-5">
                  <span className="fw-bold me-2">{mondai.mondai_number}</span>
                  <span className="fst-italic">{mondai.instruction}</span>
                </p>

                {/* Hiển thị đoạn văn (Nếu có) */}
                {mondai.passage && (
                  <div
                    className="mb-4 p-3 bg-light rounded-3 border"
                    style={{ whiteSpace: "pre-line", lineHeight: "1.8" }}
                  >
                    {mondai.passage}
                  </div>
                )}

                {/* Hiển thị ảnh đoạn văn (Nếu có) */}
                {mondai.passage_image_url && (
                  <div className="text-center mb-4">
                    <img
                      src={mondai.passage_image_url}
                      alt="Đoạn văn"
                      className="img-fluid rounded-3 border"
                      style={{ maxHeight: "500px", objectFit: "contain" }}
                    />
                  </div>
                )}

                {mondai.questions.map((q) => (
                  <div key={q.id} className="mb-5 pb-4 border-bottom">
                    <p
                      className="mb-4 fs-6 text-dark fw-bold"
                      style={{ whiteSpace: "pre-line" }}
                    >
                      {q.order}. {q.question_text}
                    </p>

                    <div className="d-flex flex-column gap-2 mb-4">
                      {[
                        { id: "1", text: q.option_1 },
                        { id: "2", text: q.option_2 },
                        { id: "3", text: q.option_3 },
                        { id: "4", text: q.option_4 },
                      ].map((option) => {
                        const isSelected = answers[q.id] === option.id;
                        const isCorrect = option.id === q.correct_answer;
                        let borderClass = "border rounded-3 p-2";
                        if (isSelected) {
                          borderClass += isCorrect
                            ? " border-success bg-success-subtle"
                            : " border-danger bg-danger-subtle";
                        }
                        return (
                          <label
                            key={option.id}
                            className={`d-flex align-items-center ${borderClass}`}
                            style={{ cursor: "pointer" }}
                          >
                            <input
                              type="radio"
                              name={`answer-${q.id}`}
                              className="form-check-input me-3 ms-1"
                              checked={isSelected}
                              onChange={() =>
                                handleSelectAnswer(q.id, option.id)
                              }
                            />
                            <span className="text-dark">
                              {option.id}. {option.text}
                            </span>
                          </label>
                        );
                      })}
                    </div>

                    <div>
                      <button
                        className="btn btn-link text-decoration-none fw-bold p-0 text-primary"
                        onClick={() => toggleExplanation(q.id)}
                      >
                        {explanations[q.id]
                          ? "Ẩn giải thích ʌ"
                          : "Xem giải thích ˅"}
                      </button>
                    </div>

                    {explanations[q.id] && (
                      <div className="mt-3 p-4 bg-light rounded-4 border">
                        <p className="fw-bold text-success mb-3">
                          Đáp án đúng: {q.correct_answer}
                        </p>
                        <p
                          className="small text-secondary mb-0"
                          style={{ whiteSpace: "pre-line" }}
                        >
                          {q.explanation || "Đang cập nhật giải thích..."}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default ReadingTest;
