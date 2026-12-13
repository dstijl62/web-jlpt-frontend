import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../services/api"; // Dùng hàm api có sẵn của bạn để tự động gắn CSRF
import "./Mocktest.css";

function Listening() {
  const [activeTest, setActiveTest] = useState(1);
  const [answers, setAnswers] = useState({});
  const [explanations, setExplanations] = useState({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isListeningOpen, setIsListeningOpen] = useState(true);

  // State lưu dữ liệu từ API
  const [testsList, setTestsList] = useState([]);
  const [questionsData, setQuestionsData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Gọi API lấy danh sách bài test khi trang vừa tải
  useEffect(() => {
    api
      .get("/listening/")
      .then((response) => {
        setTestsList(response.data);
        setLoading(false);

        // Nếu có dữ liệu, tự động load bài test đầu tiên
        if (response.data.length > 0) {
          setActiveTest(response.data[0].id);
        }
      })
      .catch((error) => {
        console.error("Lỗi lấy dữ liệu bài nghe:", error);
        setLoading(false);
      });
  }, []);

  // Khi activeTest thay đổi, cập nhật lại danh sách câu hỏi
  useEffect(() => {
    if (testsList.length > 0) {
      // Tìm bài test đang chọn
      const currentTest = testsList.find((t) => t.id === activeTest);

      if (currentTest && currentTest.questions) {
        // Định dạng lại dữ liệu để khớp với giao diện
        const formattedQuestions = currentTest.questions.map((q, index) => ({
          id: q.id,
          questionNumber: index + 1,
          questionText: q.question_text,
          audioUrl: q.audio_url,
          imageUrl: q.image_url,
          options: [
            { id: "A", text: q.option_a },
            { id: "B", text: q.option_b },
            { id: "C", text: q.option_c },
            { id: "D", text: q.option_d },
          ],
          correctAnswer: q.correct_answer,
          explanation: {
            summary: q.transcript || "Đang cập nhật transcript...",
          },
        }));
        setQuestionsData(formattedQuestions);
      } else {
        setQuestionsData([]);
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
      {/* Nút mở danh mục (Chỉ hiện khi Sidebar đóng trên PC) */}
      {/* === THANH SIDEBAR BÊN TRÁI === */}

      {/* NÚT MỞ DANH MỤC (Nằm bên trái, hiện khi Sidebar đóng) */}
      {!isSidebarOpen && (
        <div
          className="d-none d-md-block"
          style={{ position: "fixed", top: "90px", left: "20px", zIndex: 1000 }}
        >
          <button
            className="btn glass-btn d-flex align-items-center px-3 py-2"
            onClick={() => setIsSidebarOpen(true)}
          >
            <i className="bi bi-list fs-5 me-2"></i> Mở danh mục
          </button>
        </div>
      )}
      {/* === THANH SIDEBAR BÊN TRÁI === */}
      <div className={`mocktest-sidebar ${isSidebarOpen ? "open" : "closed"}`}>
        {/* Header của Sidebar */}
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
          {/* 1. THƯ MỤC CHA: LUYỆN NGHE */}
          <div className="mb-3">
            {/* Nút bấm để đóng/mở thư mục */}
            <div
              className="fw-bold text-dark mb-2 d-flex align-items-center justify-content-between"
              onClick={() => setIsListeningOpen(!isListeningOpen)}
              style={{ cursor: "pointer" }}
            >
              <div>
                <i className="bi bi-headphones me-2 text-warning"></i> Luyện
                nghe
              </div>
              <i
                className={`bi ${isListeningOpen ? "bi-chevron-up" : "bi-chevron-down"} fs-6 text-muted`}
              ></i>
            </div>

            {/* CÂY THƯ MỤC CON: DANH SÁCH BÀI NGHE */}
            {isListeningOpen && (
              <ul className="list-unstyled ms-3 border-start border-2 border-light ps-2 mb-0">
                {testsList.map((test) => (
                  <li key={test.id} className="mb-1">
                    <Link
                      to="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveTest(test.id);
                        setAnswers({});
                      }}
                      className={`text-decoration-none d-block py-1 px-2 rounded ${activeTest === test.id ? "bg-warning-subtle text-warning fw-bold" : "text-secondary"}`}
                    >
                      {test.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* 2. CÁC CHỨC NĂNG KHÁC (Ngang cấp với Luyện nghe) */}
          <ul className="list-unstyled border-top pt-3">
            <li className="mb-2">
              <Link
                to="/mocktest"
                className="text-decoration-none text-dark d-flex align-items-center py-1 px-2 rounded hover-bg-light"
              >
                <i className="bi bi-journal-check me-2"></i> Mocktest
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
        {/* Nút mở danh mục (Chỉ hiện trên Mobile) */}
        {!isSidebarOpen && (
          <div className="d-md-none mb-3">
            <button
              className="btn glass-btn btn-sm d-flex align-items-center"
              onClick={() => setIsSidebarOpen(true)}
            >
              <i className="bi bi-list fs-5 me-2"></i> Mở Danh mục
            </button>
          </div>
        )}

        <div className="d-flex align-items-center mb-4 p-3 bg-white rounded-4 custom-card-shadow content-header">
          <h4 className="fw-bold m-0">Bài Nghe</h4>
        </div>

        {loading ? (
          <div className="text-center mt-5">
            <h5>Đang tải dữ liệu...</h5>
          </div>
        ) : (
          <div className="card custom-card-shadow border-0 rounded-4 p-4 p-md-5 bg-white">
            {questionsData.length === 0 ? (
              <p className="text-muted text-center">
                Chưa có câu hỏi nào cho bài nghe này.
              </p>
            ) : (
              questionsData.map((q) => (
                <div key={q.id} className="mb-5 pb-4 border-bottom">
                  {/* === 1. KHUNG AUDIO === */}
                  <div className="audio-player-wrapper mb-4">
                    <audio controls className="w-100 custom-audio">
                      <source src={q.audioUrl} type="audio/mpeg" />
                      Trình duyệt của bạn không hỗ trợ thẻ audio.
                    </audio>
                  </div>

                  {/* === 2. HÌNH ẢNH MINH HỌA (Chỉ hiện nếu có imageUrl) === */}
                  {q.imageUrl && (
                    <div className="text-center mb-4">
                      <img
                        src={q.imageUrl}
                        alt="Minh họa đề bài"
                        className="img-fluid rounded-3 shadow-sm"
                        style={{ maxHeight: "300px", objectFit: "cover" }}
                      />
                    </div>
                  )}

                  {/* === 3. CÂU HỎI === */}
                  <h5 className="fw-bold mb-2">Câu hỏi {q.questionNumber}.</h5>
                  <p className="mb-4 fs-6 text-dark">{q.questionText}</p>

                  {/* === 4. CÁC ĐÁP ÁN === */}
                  <div className="d-flex flex-column gap-2 mb-4">
                    {q.options.map((option) => {
                      const isSelected = answers[q.id] === option.id;
                      const isCorrect = option.id === q.correctAnswer;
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
                            onChange={() => handleSelectAnswer(q.id, option.id)}
                          />
                          <span className="text-dark">
                            ({option.id}) {option.text}
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  {/* === 5. NÚT XEM TRANSCRIPT === */}
                  <div>
                    <button
                      className="btn btn-link text-decoration-none fw-bold p-0 text-primary"
                      onClick={() => toggleExplanation(q.id)}
                    >
                      {explanations[q.id]
                        ? "Ẩn Transcript ʌ"
                        : "Xem Transcript ˅"}
                    </button>
                  </div>

                  {/* === 6. NỘI DUNG TRANSCRIPT === */}
                  {explanations[q.id] && (
                    <div className="mt-3 p-4 bg-light rounded-4 border">
                      <p
                        className="small text-secondary mb-0"
                        style={{ whiteSpace: "pre-line" }}
                      >
                        {q.explanation.summary}
                      </p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Listening;
