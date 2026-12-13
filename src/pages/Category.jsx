import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import api from "../services/api";

function Category() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const categorySlug = searchParams.get("category") || "";

  useEffect(() => {
    // Lấy danh sách danh mục
    api
      .get("/categories/")
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    // Nếu có danh mục được chọn, lấy sản phẩm của danh mục đó
    if (categorySlug) {
      api
        .get("/products/")
        .then((response) => {
          // Lọc sản phẩm có category khớp với slug
          const filtered = response.data.filter((p) =>
            p.category.some((c) => c.slug === categorySlug),
          );
          setProducts(filtered);
        })
        .catch((error) => console.error(error));
    } else {
      // Nếu không có danh mục, hiển thị tất cả
      api
        .get("/products/")
        .then((response) => setProducts(response.data))
        .catch((error) => console.error(error));
    }
  }, [categorySlug]);

  return (
    <div className="container mt-4 mb-5">
      <div className="row">
        {/* Cột trái: Danh sách danh mục */}
        <div className="col-md-3 mb-4">
          <h5 className="mb-3">Danh mục</h5>
          <div className="list-group">
            <Link
              to="/category"
              className={`list-group-item list-group-item-action ${!categorySlug ? "active" : ""}`}
            >
              Tất cả sản phẩm
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/category?category=${cat.slug}`}
                className={`list-group-item list-group-item-action ${categorySlug === cat.slug ? "active" : ""}`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Cột phải: Danh sách sản phẩm */}
        <div className="col-md-9">
          <h4 className="mb-4">Sản phẩm</h4>
          <div className="row">
            {products.length === 0 ? (
              <div className="col-12">
                <p className="text-muted">Không có sản phẩm nào.</p>
              </div>
            ) : (
              products.map((product) => (
                <div
                  key={product.id}
                  className="col-lg-4 col-md-6 product-img pb-3"
                >
                  <div className="product-card">
                    <Link to={`/view_detail?id=${product.id}`}>
                      <img
                        className="rounded img-fluid product-image"
                        src={`http://localhost:8000${product.ImageURL}`}
                        alt={product.name}
                        style={{
                          height: "200px",
                          objectFit: "cover",
                          width: "100%",
                        }}
                      />
                    </Link>
                    <div className="box-element product p-3">
                      <h6>
                        <strong>{product.name}</strong>
                      </h6>
                      <hr />
                      <Link
                        className="btn btn-outline-success w-100"
                        to={`/view_detail?id=${product.id}`}
                      >
                        Xem chi tiết
                      </Link>
                      <h5 className="text-success mt-2">
                        <strong>
                          {product.price.toLocaleString("vi-VN")} VND
                        </strong>
                      </h5>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Category;
