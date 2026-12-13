import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
// import api from "../services/api"; // Tạm ẩn API vì không dùng backend
import "./Library-2.css";

function Library2() {
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [isArticleExpanded, setIsArticleExpanded] = useState(false); // State cho bài viết
  const itemsPerPage = 9;

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const categorySlug = searchParams.get("category") || "";

  // --- DỮ LIỆU TĨNH (MOCK DATA) ---
  const mockMaterials = [
    {
      id: 1,
      title: "Đề thi JLPT N1 chính thức các năm",
      category: "n1",
      download_link: "https://allwebtoolz.com/ppl/jlpt-n1-cac-nam",
      ImageURL: "/images/Library/jlpt-n1a.png",
    },
    {
      id: 2,
      title: "Đề thi JLPT N2 chính thức các năm",
      category: "n2",
      download_link: "https://allwebtoolz.com/ppl/jlpt-n2-cac-nam",
      ImageURL: "/images/Library/jlpt-n2a.png",
    },
    {
      id: 3,
      title: "Đề thi JLPT N3 chính thức các năm",
      category: "n3",
      download_link: "https://allwebtoolz.com/ppl/jlpt-n3-cac-nam",
      ImageURL: "/images/Library/jlpt-n3a.png",
    },
    {
      id: 4,
      title: "Đề thi JLPT N4 chính thức các năm",
      category: "n4",
      download_link: "https://allwebtoolz.com/ppl/jlpt-n4-cac-nam",
      ImageURL: "/images/Library/jlpt-n4a.png",
    },
    {
      id: 5,
      title: "Đề thi JLPT N5 chính thức các năm",
      category: "n5",
      download_link: "https://allwebtoolz.com/ppl/jlpt-n5-72024",
      ImageURL: "/images/Library/jlpt-n5a.png",
    },
  ];

  const [materials, setMaterials] = useState([]);

  // Danh mục tĩnh
  const jlptCategories = [
    { id: 1, name: "Đề thi JLPT N1", slug: "n1" },
    { id: 2, name: "Đề thi JLPT N2", slug: "n2" },
    { id: 3, name: "Đề thi JLPT N3", slug: "n3" },
    { id: 4, name: "Đề thi JLPT N4", slug: "n4" },
    { id: 5, name: "Đề thi JLPT N5", slug: "n5" },
    { id: 6, name: "Tài liệu ôn thi", slug: "tai-lieu-on-thi" },
  ];

  // --- LOGIC LỌC DỮ LIỆU TĨNH THAY VÌ GỌI API ---
  useEffect(() => {
    const timer = setTimeout(() => {
      if (categorySlug) {
        const filtered = mockMaterials.filter(
          (item) => item.category === categorySlug,
        );
        setMaterials(filtered);
      } else {
        setMaterials(mockMaterials);
      }
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [categorySlug]);

  // --- LOGIC PHÂN TRANG ---
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = materials.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(materials.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="container mt-4 mb-5">
      <div className="row">
        {/* CỘT TRÁI: DANH MỤC */}
        <div className="col-md-3 mb-4">
          <h5 className="mb-3 fw-bold ms-3">DANH MỤC</h5>
          <ul className="list-unstyled category-list">
            <li>
              <Link
                to="/library-2"
                onClick={() => setCurrentPage(1)}
                className={`text-decoration-none ${!categorySlug ? "active-category" : ""}`}
              >
                Tất cả tài liệu
              </Link>
            </li>
            {jlptCategories.map((cat) => (
              <li key={cat.id}>
                <Link
                  to={`/library-2?category=${cat.slug}`}
                  onClick={() => setCurrentPage(1)}
                  className={`text-decoration-none ${categorySlug === cat.slug ? "active-category" : ""}`}
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* CỘT PHẢI: NỘI DUNG CHÍNH (BÀI VIẾT + TÀI LIỆU) */}
        <div className="col-md-9">
          {/* ================= KHỐI BÀI VIẾT (SEO) ================= */}
          <div className="article-content mb-5">
            <h3 className="fw-bold text-center mb-4">
              Cách tính điểm JLPT từ N5 đến N1 theo cấu trúc đề mới nhất
            </h3>

            {/* BỌC NỘI DUNG VÀO THẺ DIV CÓ CLASS ĐỘNG */}
            <div
              className={`article-body ${isArticleExpanded ? "expanded" : "collapsed"}`}
            >
              <p style={{ textAlign: "justify" }}>
                Kỳ thi Năng lực Tiếng Nhật JLPT không chỉ đơn giản tính điểm dựa
                trên số câu trả lời đúng, mà còn phụ thuộc vào mẫu đáp án mà thí
                sinh chọn. Điều này có nghĩa là bạn không thể tính toán chính
                xác điểm số của mình chỉ dựa vào số câu trả lời đúng. Tuy nhiên,
                bạn vẫn có thể ước lượng điểm số của mình dựa trên cấu trúc đề
                thi mới nhất từ N5 đến N1. Dưới đây là hướng dẫn chi tiết cách
                tính điểm thi JLPT cho mỗi cấp độ theo form đề mới nhất năm
                2024.
              </p>

              {/* Hình ảnh minh họa chung */}
              <div className="text-center my-4">
                <div className="d-flex justify-content-center gap-3 flex-wrap mb-3">
                  <img
                    src="/images/Library/cach_tinh_diem_JLPT_N5_N4.png"
                    alt="Thang điểm đỗ JLPT N5 N4"
                    className="img-fluid article-img-main"
                  />
                  <img
                    src="/images/Library/cach_tinh_diem_JLPT_N321.png"
                    alt="Thang điểm đỗ JLPT N3 N2 N1"
                    className="img-fluid article-img-main"
                  />
                </div>
                <p className="text-muted small mt-2 fst-italic">
                  Thang điểm đỗ và mức điểm tối thiểu cần đạt để đỗ JLPT N3, N2,
                  N1
                </p>
              </div>

              <h5 className="fw-bold mt-4">1. Cách tính điểm JLPT N5</h5>
              <div className="text-center my-3">
                <img
                  src="/images/Library/cach-tinh-diem-n5.png"
                  alt="Cách tính điểm N5"
                  className="img-fluid article-img-detail"
                />
              </div>

              <h5 className="fw-bold mt-4">2. Cách tính điểm JLPT N4</h5>
              <div className="text-center my-3">
                <img
                  src="/images/Library/cach-tinh-diem-n4.png"
                  alt="Cách tính điểm N4"
                  className="img-fluid article-img-detail"
                />
              </div>

              <h5 className="fw-bold mt-4">3. Cách tính điểm JLPT N3</h5>
              <div className="text-center my-3">
                <img
                  src="/images/Library/cach-tinh-diem-n3.jpg"
                  alt="Cách tính điểm N3"
                  className="img-fluid article-img-detail"
                />
              </div>

              <h5 className="fw-bold mt-4">4. Cách tính điểm JLPT N2</h5>
              <div className="text-center my-3">
                <img
                  src="/images/Library/cach-tinh-diem-n2.png"
                  alt="Cách tính điểm N2"
                  className="img-fluid article-img-detail"
                />
              </div>

              <h5 className="fw-bold mt-4">5. Cách tính điểm JLPT N1</h5>
              <div className="text-center my-3">
                <img
                  src="/images/Library/cach-tinh-diem-n1.png"
                  alt="Cách tính điểm N1"
                  className="img-fluid article-img-detail"
                />
              </div>

              {/* Ghi chú */}
              <div className="mt-4 p-3 bg-light rounded text-muted small fst-italic border-start border-4 border-warning">
                <p className="mb-1">
                  * Lưu ý: Số lượng câu hỏi trong bảng trên được cập nhật theo
                  đề thi mới nhất năm 2024.
                </p>
                <p className="mb-1">
                  Thông tin về cách tính điểm này mang tính chất tham khảo. Bạn
                  có thể dùng hướng dẫn này để tự tính điểm khi làm thử các bài
                  thi hoặc để ước lượng số điểm của mình sau khi thi thật.
                </p>
                <p className="mb-0 fw-bold text-dark">
                  Chúc bạn thành công và đạt được kết quả tốt nhất trong kỳ thi
                  JLPT!
                </p>
              </div>
            </div>
            {/* KẾT THÚC THẺ DIV BỌC NỘI DUNG */}

            {/* NÚT XEM THÊM / THU GỌN */}
            <div className="text-center mt-4">
              <button
                className="btn btn-outline-success px-4"
                onClick={() => setIsArticleExpanded(!isArticleExpanded)}
              >
                {isArticleExpanded ? "Thu gọn ▲" : "Xem thêm ▼"}
              </button>
            </div>
          </div>
          {/* ================= KẾT THÚC KHỐI BÀI VIẾT ================= */}

          <h4 className="mb-4 fw-bold text-center">DANH SÁCH TÀI LIỆU</h4>

          {loading ? (
            <div className="text-center mt-5">
              <p>Đang tải tài liệu...</p>
            </div>
          ) : (
            <>
              <div className="row">
                {currentItems.length === 0 ? (
                  <div className="col-12">
                    <p className="text-muted">Không có tài liệu nào.</p>
                  </div>
                ) : (
                  currentItems.map((item) => (
                    <div key={item.id} className="col-lg-4 col-md-6 pb-4">
                      <div className="product-card">
                        <img
                          className="img-fluid w-100 product-image"
                          src={
                            item.ImageURL ||
                            "https://via.placeholder.com/300x220?text=No+Image"
                          }
                          alt={item.title}
                          style={{
                            height: "220px",
                            objectFit: "cover",
                            borderRadius: "8px",
                          }}
                        />
                        <div className="px-3">
                          <h6 className="fw-bold mt-2 mb-2">{item.title}</h6>
                          <hr className="my-2" />
                          <a
                            href={item.download_link || "#"}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-outline-success w-100 btn-sm custom-btn"
                          >
                            Download Now
                          </a>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* --- THANH ĐIỀU HƯỚNG PHÂN TRANG --- */}
              {totalPages > 1 && (
                <div className="d-flex justify-content-center mt-4">
                  <ul className="pagination">
                    <li
                      className={`page-item ${currentPage === 1 ? "disabled" : ""}`}
                    >
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(currentPage - 1)}
                      >
                        &lsaquo;
                      </button>
                    </li>
                    {[...Array(totalPages)].map((_, index) => {
                      const pageNum = index + 1;
                      if (
                        pageNum === 1 ||
                        pageNum === totalPages ||
                        (pageNum >= currentPage - 1 &&
                          pageNum <= currentPage + 1)
                      ) {
                        return (
                          <li
                            key={pageNum}
                            className={`page-item ${currentPage === pageNum ? "active" : ""}`}
                          >
                            <button
                              className="page-link"
                              onClick={() => handlePageChange(pageNum)}
                            >
                              {pageNum}
                            </button>
                          </li>
                        );
                      } else if (
                        pageNum === currentPage - 2 ||
                        pageNum === currentPage + 2
                      ) {
                        return (
                          <li key={pageNum} className="page-item disabled">
                            <span className="page-link">...</span>
                          </li>
                        );
                      }
                      return null;
                    })}
                    <li
                      className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}
                    >
                      <button
                        className="page-link"
                        onClick={() => handlePageChange(currentPage + 1)}
                      >
                        &rsaquo;
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Library2;
