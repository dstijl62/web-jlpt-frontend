import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/useCart";
import SubNavbar from "../components/SubNavbar";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { fetchCartCount } = useCart();

  // State quản lý Load More / Show Less
  const [visibleCount, setVisibleCount] = useState(12);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    api
      .get("/products/")
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Lỗi lấy sản phẩm:", error);
        setLoading(false);
      });
  }, []);

  const addToCart = (productId) => {
    api
      .post("/cart/update/", { productId, action: "add" })
      .then(() => {
        alert("Đã thêm vào giỏ hàng!");
        fetchCartCount();
      })
      .catch((error) => {
        if (error.response && error.response.status === 403) {
          alert("Vui lòng đăng nhập để thêm vào giỏ hàng!");
        } else {
          console.error(error);
          alert("Có lỗi xảy ra, vui lòng thử lại.");
        }
      });
  };

  // Hàm xử lý nút Load More / Show Less
  const handleToggle = () => {
    if (isExpanded) {
      setVisibleCount(12); // Thu gọn
      setIsExpanded(false);
    } else {
      setVisibleCount(products.length); // Mở rộng hết
      setIsExpanded(true);
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <h4>Đang tải sản phẩm...</h4>
      </div>
    );
  }

  // Lấy danh sách sản phẩm dựa trên visibleCount
  const displayedProducts = products.slice(0, visibleCount);

  // Lọc riêng đồ uống (Desserts) để hiển thị ở khối dưới
  // (Bạn có thể điều chỉnh slug này nếu tên danh mục trong DB của bạn khác)
  const desserts = products
    .filter((p) =>
      p.category.some((c) => c.slug === "desserts" || c.name === "Desserts"),
    )
    .slice(0, 4); // Chỉ lấy 4 món như bản cũ

  return (
    <div>
      {/* 1. Phần Hero Banner (Tiêu đề) */}
      <div className="container">
        <div className="row">
          <div className="col-12 text-center py-5">
            <h1>Trưa Nay Ăn Gì !!</h1>
          </div>
        </div>
      </div>

      {/* 2. THANH NAV PHỤ */}
      {/* 2. THANH NAV PHỤ */}
      <div className="container">
        <div className="row justify-content-center">
          {/* col-10: màn hình điện thoại chiếm 10/12
              col-md-8: màn hình máy tính bảng chiếm 8/12
              col-lg-6: màn hình máy tính lớn chiếm 6/12 (50%) */}
          <div className="col-10 col-md-8 col-lg-6">
            <SubNavbar />
          </div>
        </div>
      </div>

      {/* 2. Phần Slider Lớn (Giữ nguyên) */}
      <div className="container pb-5">
        <div className="row">
          <div className="col-12">
            <div
              id="carouselExampleDark"
              className="carousel carousel-dark slide"
              data-bs-ride="carousel"
              data-bs-interval="3000"
            >
              <div className="carousel-indicators">
                <button
                  type="button"
                  data-bs-target="#carouselExampleDark"
                  data-bs-slide-to="0"
                  className="active"
                ></button>
                <button
                  type="button"
                  data-bs-target="#carouselExampleDark"
                  data-bs-slide-to="1"
                ></button>
                <button
                  type="button"
                  data-bs-target="#carouselExampleDark"
                  data-bs-slide-to="2"
                ></button>
              </div>
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img
                    src="/images/banner/1.jpg"
                    className="d-block w-100"
                    alt="Banner 1"
                  />
                  <div className="carousel-caption d-none d-md-block">
                    <h5>Cá diêu hồng hấp gừng hành</h5>
                    <p>
                      Cá hấp nóng hổi, thịt cá mềm ngọt, dậy mùi thơm của hành
                      lá, gừng, thì là...
                    </p>
                  </div>
                </div>
                <div className="carousel-item">
                  <img
                    src="/images/banner/2.jpg"
                    className="d-block w-100"
                    alt="Banner 2"
                  />
                  <div className="carousel-caption d-none d-md-block">
                    <h5>Sườn nướng ngũ vị</h5>
                    <p>
                      Sườn đẫm nướng sốt lên màu nâu đỏ, khi ăn róc xương, thịt
                      mềm mọng nước...
                    </p>
                  </div>
                </div>
                <div className="carousel-item">
                  <img
                    src="/images/banner/3.jpg"
                    className="d-block w-100"
                    alt="Banner 3"
                  />
                  <div className="carousel-caption d-none d-md-block">
                    <h5>Nem chim bồ câu - món ngon Bát Tràng</h5>
                    <p>
                      Món ăn này cùng với su hào xào mực, canh măng mực làm nên
                      mâm cỗ làng gốm Bát Tràng...
                    </p>
                  </div>
                </div>
              </div>
              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExampleDark"
                data-bs-slide="prev"
              >
                <span
                  className="carousel-control-prev-icon"
                  aria-hidden="true"
                ></span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExampleDark"
                data-bs-slide="next"
              >
                <span
                  className="carousel-control-next-icon"
                  aria-hidden="true"
                ></span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Phần Slider Nhỏ (Giữ nguyên) */}
      {/* ... (Bạn giữ nguyên phần Slider nhỏ ở đây) ... */}

      {/* 4. Phần Text và Button */}
      <div className="container mt-5">
        <div className="row justify-content-center pb-5">
          <div className="col-md-8">
            <div className="text-md-center">
              <h4 className="fs-5">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe,
                dolorem voluptatum. Temporibus amet mollitia
              </h4>
              <p className="small text-secondary">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Provident commodi quas adipisci quod? Similique, eligendi illum?
                Eum modi rem dolorem minus nisi dolore ullam!
              </p>
              <a
                href="#!"
                className="col-md-4 btn btn-success btn-sm d-inline-flex justify-content-center align-items-center"
              >
                <i className="bi bi-bag-fill me-2"></i> View all products
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Phần Danh sách sản phẩm chính (12 sản phẩm) */}
      <div className="container mt-4">
        <div className="row">
          {displayedProducts.map((product) => (
            <div
              key={product.id}
              className="col-lg-3 col-md-4 col-sm-6 product-img pb-3"
            >
              <div className="product-card">
                <Link to={`/view_detail?id=${product.id}`}>
                  <img
                    className="rounded img-fluid product-image"
                    src={`http://localhost:8000${product.ImageURL}`}
                    alt={product.name}
                  />
                </Link>
                <div className="box-element product p-3">
                  <h6>
                    <strong>{product.name}</strong>
                  </h6>
                  <hr />
                  <button
                    className="btn btn-outline-secondary add-btn update-cart"
                    onClick={() => addToCart(product.id)}
                  >
                    Thêm vào giỏ hàng
                  </button>
                  <Link
                    className="btn btn-outline-success ms-2"
                    to={`/view_detail?id=${product.id}`}
                  >
                    Xem
                  </Link>
                  <h5 className="text-success mt-2">
                    <strong>{product.price.toLocaleString("vi-VN")} VND</strong>
                  </h5>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Nút Load More / Show Less */}
        <div className="text-center mt-4 mb-5 load-more-wrapper">
          <button
            className="col-md-3 btn btn-warning btn-sm px-4"
            onClick={handleToggle}
          >
            {isExpanded ? "Show less" : "Load more"}
          </button>
        </div>
      </div>

      {/* 6. Phần Khối Đồ uống (Desserts) */}
      <div className="container mb-5">
        <div className="row">
          {/* Món 1 */}
          <div className="col-lg-3 col-md-4 col-sm-6 product-img pb-3">
            <div className="product-card">
              <img
                className="rounded img-fluid product-image"
                src="/images/desserts/1.webp"
                alt="Nước rau má"
              />
              <div className="box-element product p-3">
                <h6>
                  <strong>Nước rau má - đậu xanh</strong>
                </h6>
                <hr />
                <button className="btn btn-outline-secondary add-btn update-cart">
                  Thêm vào giỏ hàng
                </button>
                <a className="btn btn-outline-success ms-2" href="#">
                  Xem
                </a>
                <h5 className="text-success mt-2">
                  <strong>30,000 VND</strong>
                </h5>
              </div>
            </div>
          </div>
          {/* Món 2 */}
          <div className="col-lg-3 col-md-4 col-sm-6 product-img pb-3">
            <div className="product-card">
              <img
                className="rounded img-fluid product-image"
                src="/images/desserts/2.webp"
                alt="Trà đào cam sả"
              />
              <div className="box-element product p-3">
                <h6>
                  <strong>Trà đào cam sả</strong>
                </h6>
                <hr />
                <button className="btn btn-outline-secondary add-btn update-cart">
                  Thêm vào giỏ hàng
                </button>
                <a className="btn btn-outline-success ms-2" href="#">
                  Xem
                </a>
                <h5 className="text-success mt-2">
                  <strong>30,000 VND</strong>
                </h5>
              </div>
            </div>
          </div>
          {/* Món 3 */}
          <div className="col-lg-3 col-md-4 col-sm-6 product-img pb-3">
            <div className="product-card">
              <img
                className="rounded img-fluid product-image"
                src="/images/desserts/3.webp"
                alt="Trà tắc"
              />
              <div className="box-element product p-3">
                <h6>
                  <strong>Trà tắc</strong>
                </h6>
                <hr />
                <button className="btn btn-outline-secondary add-btn update-cart">
                  Thêm vào giỏ hàng
                </button>
                <a className="btn btn-outline-success ms-2" href="#">
                  Xem
                </a>
                <h5 className="text-success mt-2">
                  <strong>30,000 VND</strong>
                </h5>
              </div>
            </div>
          </div>
          {/* Món 4 */}
          <div className="col-lg-3 col-md-4 col-sm-6 product-img pb-3">
            <div className="product-card">
              <img
                className="rounded img-fluid product-image"
                src="/images/desserts/4.webp"
                alt="Chè xoài"
              />
              <div className="box-element product p-3">
                <h6>
                  <strong>Chè xoài</strong>
                </h6>
                <hr />
                <button className="btn btn-outline-secondary add-btn update-cart">
                  Thêm vào giỏ hàng
                </button>
                <a className="btn btn-outline-success ms-2" href="#">
                  Xem
                </a>
                <h5 className="text-success mt-2">
                  <strong>30,000 VND</strong>
                </h5>
              </div>
            </div>
          </div>
        </div>

        {/* Nút View More của khối Đồ uống */}
        <div className="text-center mt-4 mb-5 load-more-wrapper">
          <button className="col-md-3 btn btn-success btn-sm px-4">
            View more
          </button>
        </div>
      </div>

      {/* 7. Phần Favorite Dish (Món ăn yêu thích) */}
      <section className="py-4">
        <div className="container">
          {/* Tiêu đề trên cùng */}
          <div className="row justify-content-center">
            <div className="col-md-10 text-md-center">
              <h4 className="fs-5">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe,
                dolorem voluptatum. Temporibus amet mollitia
              </h4>
              <p className="small text-secondary">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Provident commodi quas adipisci quod? Similique, eligendi illum?
                Eum modi rem dolorem minus nisi dolore ullam!
              </p>
              <a
                href="#!"
                className="rounded-pill btn btn-sm btn-outline-danger d-inline-flex justify-content-center align-items-center px-5 mb-5"
              >
                View all courses
              </a>
            </div>
          </div>

          {/* Nội dung 2 cột */}
          <div className="row mt-4">
            {/* Cột trái: Danh mục */}
            <div className="col-md-3">
              <div className="list-group small mb-3">
                <div className="list-group-item text-bg-light fw-bold fs-5">
                  Categories
                </div>
                <a
                  className="align-items-center list-group-item d-flex justify-content-between"
                  href="#!"
                >
                  Premium Meal
                  <span className="badge rounded-pill text-bg-warning">14</span>
                </a>
                <a
                  className="align-items-center list-group-item d-flex justify-content-between"
                  href="#!"
                >
                  Free Order
                  <span className="badge rounded-pill text-bg-warning">1</span>
                </a>
              </div>

              <div className="list-group small mb-3 mb-md-0">
                <div className="list-group-item text-bg-light fw-bold fs-6">
                  Meal by Topics
                </div>
                <a
                  className="align-items-center list-group-item d-flex justify-content-between"
                  href="#!"
                >
                  Coding
                  <span className="badge rounded-pill text-bg-warning">14</span>
                </a>
                <a
                  className="align-items-center list-group-item d-flex justify-content-between"
                  href="#!"
                >
                  Programming
                  <span className="badge rounded-pill text-bg-warning">1</span>
                </a>
                <a
                  className="align-items-center list-group-item d-flex justify-content-between"
                  href="#!"
                >
                  Design
                  <span className="badge rounded-pill text-bg-warning">1</span>
                </a>
              </div>
            </div>

            {/* Cột phải: Danh sách món ăn */}
            <div className="col-md-9">
              <div className="list-group small">
                <div className="align-items-center list-group-item d-flex justify-content-between text-bg-light fw-bold">
                  <label className="fs-5">Favorite dish of the week</label>
                  <span className="rounded-pill btn btn-sm btn-outline-success">
                    99 Dish Available
                  </span>
                </div>

                {/* Món 1 */}
                <a href="#!" className="list-group-item list-group-item-action">
                  <div className="row align-items-center">
                    <div className="col-12 col-lg-4">
                      <div className="product-card">
                        <img
                          src="/images/banner/1.jpg"
                          alt=""
                          className="rounded img-fluid product-image"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-lg-8">
                      <h5>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit.
                      </h5>
                      <p className="text-secondary">
                        Lorem ipsum, dolor sit amet consectetur adipisicing
                        elit. Consequuntur esse aperiam iusto ut voluptatem
                        fuga, voluptates distinctio laboriosam error
                      </p>
                      <div className="d-flex align-items-center">
                        <span className="px-2 py-1 rounded-pill text-bg-warning me-2 d-inline-flex align-items-center">
                          <i className="bi bi-star-fill me-2"></i> Rating: 9.5
                        </span>
                        <span className="px-2 py-1 rounded-pill text-bg-success me-2">
                          Add cart
                        </span>
                        <span className="px-2 py-1 rounded-pill btn btn-outline-success me-2 d-flex align-items-center">
                          60,000 VND
                        </span>
                      </div>
                    </div>
                  </div>
                </a>

                {/* Món 2 */}
                <a href="#!" className="list-group-item list-group-item-action">
                  <div className="row align-items-center">
                    <div className="col-12 col-lg-4">
                      <div className="product-card">
                        <img
                          src="/images/banner/2.jpg"
                          alt=""
                          className="rounded img-fluid product-image"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-lg-8">
                      <h5>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit.
                      </h5>
                      <p className="text-secondary">
                        Lorem ipsum, dolor sit amet consectetur adipisicing
                        elit. Consequuntur esse aperiam iusto ut voluptatem
                        fuga, voluptates distinctio laboriosam error
                      </p>
                      <div className="d-flex align-items-center">
                        <span className="px-2 py-1 rounded-pill text-bg-warning me-2 d-inline-flex align-items-center">
                          <i className="bi bi-star-fill me-2"></i> Rating: 8.8
                        </span>
                        <span className="px-2 py-1 rounded-pill text-bg-success me-2">
                          Add cart
                        </span>
                        <span className="px-2 py-1 rounded-pill btn btn-outline-success me-2 d-flex align-items-center">
                          60,000 VND
                        </span>
                      </div>
                    </div>
                  </div>
                </a>

                {/* Món 3 */}
                <a href="#!" className="list-group-item list-group-item-action">
                  <div className="row align-items-center">
                    <div className="col-12 col-lg-4">
                      <div className="product-card">
                        <img
                          src="/images/banner/3.jpg"
                          alt=""
                          className="rounded img-fluid product-image"
                        />
                      </div>
                    </div>
                    <div className="col-12 col-lg-8">
                      <h5>
                        Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit.
                      </h5>
                      <p className="text-secondary">
                        Lorem ipsum, dolor sit amet consectetur adipisicing
                        elit. Consequuntur esse aperiam iusto ut voluptatem
                        fuga, voluptates distinctio laboriosam error
                      </p>
                      <div className="d-flex align-items-center">
                        <span className="px-2 py-1 rounded-pill text-bg-warning me-2 d-inline-flex align-items-center">
                          <i className="bi bi-star-fill me-2"></i> Rating: 9.8
                        </span>
                        <span className="px-2 py-1 rounded-pill text-bg-success me-2">
                          Add cart
                        </span>
                        <span className="px-2 py-1 rounded-pill btn btn-outline-success me-2 d-flex align-items-center">
                          60,000 VND
                        </span>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Phần Subscribe (Đăng ký nhận tin) */}
      <section className="subcribe text-bg-light py-5">
        <div className="container">
          <div className="row align-items-center">
            {/* Cột trái: Tiêu đề */}
            <div className="col-md-4">
              <div className="text-center mb-3 mb-md-0">
                <h5 className="text-dark text-md-end fs-4 fw-light">
                  Subscribe for newsletters
                </h5>
              </div>
            </div>

            {/* Cột phải: Form nhập email */}
            <div className="col-md-4">
              <form className="d-flex" role="subcribe">
                <div className="input-group">
                  <input
                    className="form-control form-control-sm me-0"
                    type="email"
                    placeholder="your email"
                    aria-label="Search"
                    required
                  />
                  <button
                    className="btn btn-success btn-sm d-inline-flex align-items-center"
                    type="submit"
                  >
                    <i className="bi bi-envelope-check-fill me-2"></i>
                    Subcribe
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
