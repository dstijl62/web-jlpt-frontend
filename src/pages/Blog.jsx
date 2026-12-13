import { useState } from "react";
import { Link } from "react-router-dom";
import "./Blog.css";

function Blog() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const relatedPosts = [
    {
      id: 1,
      title: "40 Địa Điểm Du Lịch Đà Lạt Nơi Tiếng Cho...",
      date: "25/02/2026",
      image: "/images/maincontent/1.webp",
    },
    {
      id: 2,
      title: "12 Ngõ Nhỏ Tại Seoul Lưng Linh Như Phim...",
      date: "6/07/2026",
      image: "/images/maincontent/2.webp",
    },
    {
      id: 3,
      title: "11 Tọa Độ Check-in Phim Trường Thượng...",
      date: "5/07/2026",
      image: "/images/maincontent/3.webp",
    },
    {
      id: 4,
      title: "25 Địa Điểm Du Lịch Đà Nẵng Nổi Tiếng...",
      date: "4/03/2026",
      image: "/images/maincontent/4.webp",
    },
  ];

  const posts = [
    {
      id: 1,
      author: "Thu Trang",
      avatar: "/images/maincontent/avatar.jpg",
      time: "7 phút",
      content:
        "Test nhân phẩm như này đủ uy tín chưa ạ? 😂 Sáng đời HĐV cho đi outlet vì thấy mây mù giăng lối, nhưng lịch trình đã lên không thay đổi được. May mà không đổi 😍. Bạn em bả... Xem thêm",
      images: [
        "/images/maincontent/5.webp",
        "/images/maincontent/6.webp",
        "/images/maincontent/7.webp",
        "/images/maincontent/8.webp",
        "/images/maincontent/9.webp",
      ],
      likes: 5,
      comments: 1,
    },
  ];

  return (
    <div className="blog-layout">
      {/* 1. KHUNG GIỮ CHỖ CỐ ĐỊNH BÊN TRÁI (Placeholder) */}
      {/* Khung này luôn chiếm không gian bên trái để khối Blog không bị nhảy */}
      <div className="blog-sidebar-placeholder d-none d-lg-block">
        {/* Bạn có thể đặt banner quảng cáo vào đây, hiện tại đang để trống màu xám nhạt */}
        <div className="bg-light rounded-3 w-100 h-100 opacity-25"></div>
      </div>

      {/* 2. THANH SIDEBAR THỰC TẾ (Trượt đè lên khung giữ chỗ) */}
      <div className={`blog-sidebar ${isSidebarOpen ? "open" : "closed"}`}>
        <div className="sidebar-header sticky-top bg-white pt-2 pb-3 border-bottom">
          <div className="d-flex justify-content-between align-items-center px-2">
            <h5 className="fw-bold m-0 text-truncate">Phù hợp với bạn</h5>
            <button
              className="btn btn-sm btn-light border"
              onClick={() => setIsSidebarOpen(false)}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
        </div>

        <ul className="list-unstyled mb-0 mt-3 px-2">
          {relatedPosts.map((post) => (
            <li key={post.id} className="mb-3 d-flex gap-2 blog-sidebar-item">
              <img
                src={post.image}
                alt={post.title}
                className="rounded"
                style={{ width: "80px", height: "60px", objectFit: "cover" }}
              />
              <div>
                <h6
                  className="mb-1"
                  style={{ fontSize: "14px", lineHeight: "1.2" }}
                >
                  {post.title}
                </h6>
                <small className="text-muted" style={{ fontSize: "12px" }}>
                  {post.date}
                </small>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* 3. KHỐI NỘI DUNG BLOG (Luôn đứng yên) */}
      <div className="blog-content">
        {/* Nút mở danh mục (Hiển thị trên Mobile/Tablet) */}
        {!isSidebarOpen && (
          <div className="d-lg-none mb-3">
            <button
              className="btn glass-btn btn-sm d-flex align-items-center"
              onClick={() => setIsSidebarOpen(true)}
            >
              <i className="bi bi-list fs-5 me-2"></i> Bài viết liên quan
            </button>
          </div>
        )}

        {/* Nút mở danh mục (Hiển thị trên máy tính) */}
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

        {/* Các bài đăng */}
        <div className="d-flex flex-column gap-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="card border-0 rounded-4 shadow-sm bg-white p-3 p-md-4"
            >
              {/* Header bài viết */}
              <div className="d-flex align-items-center mb-3">
                <img
                  src={post.avatar}
                  alt="avatar"
                  className="rounded-circle me-3"
                  style={{ width: "45px", height: "45px", objectFit: "cover" }}
                />
                <div>
                  <h6 className="fw-bold mb-0">{post.author}</h6>
                  <small className="text-muted">
                    {post.time} · <i className="bi bi-globe"></i>
                  </small>
                </div>
                <div className="ms-auto text-muted">
                  <i className="bi bi-three-dots fs-5"></i>
                </div>
              </div>

              {/* Nội dung Text */}
              <p
                className="fs-6 text-dark mb-3"
                style={{ whiteSpace: "pre-line" }}
              >
                {post.content}
              </p>

              {/* Lưới ảnh */}
              {post.images && post.images.length > 0 && (
                <div className="blog-image-container mb-3 image-bleed">
                  {post.images.length >= 5 ? (
                    <div className="blog-grid-layout">
                      <div className="blog-img-wrapper top-left">
                        <img
                          src={post.images[0]}
                          alt="img-1"
                          className="blog-grid-img"
                        />
                      </div>
                      <div className="blog-img-wrapper top-right">
                        <img
                          src={post.images[1]}
                          alt="img-2"
                          className="blog-grid-img"
                        />
                      </div>
                      <div className="blog-img-wrapper bottom-left">
                        <img
                          src={post.images[2]}
                          alt="img-3"
                          className="blog-grid-img"
                        />
                      </div>
                      <div className="blog-img-wrapper bottom-mid">
                        <img
                          src={post.images[3]}
                          alt="img-4"
                          className="blog-grid-img"
                        />
                      </div>
                      <div className="blog-img-wrapper bottom-right position-relative">
                        <img
                          src={post.images[4]}
                          alt="img-5"
                          className="blog-grid-img"
                        />
                        {post.images.length > 5 && (
                          <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-flex justify-content-center align-items-center">
                            <span className="text-white fs-3 fw-bold">
                              +{post.images.length - 5}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="row g-1">
                      {post.images.map((img, index) => (
                        <div
                          key={index}
                          className={`col-${post.images.length === 2 ? "6" : "12"}`}
                        >
                          <img
                            src={img}
                            alt={`img-${index}`}
                            className="blog-basic-img"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Thanh tương tác */}
              <div className="d-flex justify-content-between align-items-center text-muted border-top pt-3">
                <div className="d-flex gap-4">
                  <span className="cursor-pointer blog-action">
                    <i className="bi bi-hand-thumbs-up me-1"></i> {post.likes}
                  </span>
                  <span className="cursor-pointer blog-action">
                    <i className="bi bi-chat me-1"></i> {post.comments}
                  </span>
                </div>
                <span className="cursor-pointer blog-action">
                  <i className="bi bi-share"></i>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Blog;
