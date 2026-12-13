import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import api from "../services/api";
import "./Library.css";

function Library() {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- STATE CHO PHÂN TRANG ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const categorySlug = searchParams.get("category") || "";

  // Danh mục tĩnh
  const jlptCategories = [
    { id: 1, name: "Đề thi JLPT N1", slug: "n1" },
    { id: 2, name: "Đề thi JLPT N2", slug: "n2" },
    { id: 3, name: "Đề thi JLPT N3", slug: "n3" },
    { id: 4, name: "Đề thi JLPT N4", slug: "n4" },
    { id: 5, name: "Đề thi JLPT N5", slug: "n5" },
  ];
  useEffect(() => {
    const url = categorySlug
      ? `/materials/?category=${categorySlug}`
      : `/materials/`;

    // Không cần setLoading(true) ở đây nữa
    api
      .get(url)
      .then((response) => {
        setMaterials(response.data);
        setLoading(false); // Tắt loading khi có dữ liệu
      })
      .catch((error) => {
        console.error("Lỗi lấy tài liệu:", error);
        setLoading(false); // Tắt loading kể cả khi lỗi
      });
  }, [categorySlug]);
  // --- LOGIC PHÂN TRANG ---
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = materials.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(materials.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" }); // Cuộn lên đầu trang khi chuyển trang
  };

  return (
    <div className="container mt-4 mb-5">
      <div className="row">
        {/* CỘT TRÁI: DANH MỤC TĨNH */}
        <div className="col-md-3 mb-4">
          <h5 className="mb-3 fw-bold">DANH MỤC</h5>
          <ul className="list-unstyled category-list">
            <li>
              <Link
                to="/library"
                onClick={() => setCurrentPage(1)} // <--- THÊM DÒNG NÀY
                className={`text-decoration-none ${!categorySlug ? "active-category" : ""}`}
              >
                Tất cả tài liệu
              </Link>
            </li>
            {jlptCategories.map((cat) => (
              <li key={cat.id}>
                <Link
                  to={`/library?category=${cat.slug}`}
                  onClick={() => setCurrentPage(1)} // <--- THÊM DÒNG NÀY
                  className={`text-decoration-none ${categorySlug === cat.slug ? "active-category" : ""}`}
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* CỘT PHẢI: DANH SÁCH TÀI LIỆU */}
        <div className="col-md-9">
          <h4 className="mb-4 fw-bold">DANH SÁCH TÀI LIỆU</h4>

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
                            item.ImageURL
                              ? `http://localhost:8000${item.ImageURL}`
                              : "https://via.placeholder.com/300x220?text=No+Image"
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
                    {/* Nút Previous */}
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

                    {/* Các nút số trang */}
                    {[...Array(totalPages)].map((_, index) => {
                      const pageNum = index + 1;
                      // Chỉ hiển thị trang hiện tại, trang trước, trang sau và 2 trang đầu/cuối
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
                              style={
                                currentPage === pageNum
                                  ? {
                                      backgroundColor: "#dc3545",
                                      borderColor: "#dc3545",
                                      color: "white",
                                    }
                                  : {}
                              }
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

                    {/* Nút Next */}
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

export default Library;
