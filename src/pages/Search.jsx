import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import api from "../services/api";

function Search() {
  const [products, setProducts] = useState([]);

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const query = searchParams.get("q") || "";

  useEffect(() => {
    // Nếu không có query, không cần làm gì cả, mảng products đã mặc định là rỗng
    if (!query) return;

    api
      .get(`/search/?q=${query}`)
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.error("Lỗi tìm kiếm:", error);
      });
  }, [query]);

  return (
    <div className="container mt-4 mb-5">
      <h4 className="mb-4">Kết quả tìm kiếm cho: "{query}"</h4>

      {products.length === 0 && query ? (
        <div className="alert alert-warning">
          Không tìm thấy sản phẩm nào phù hợp.
        </div>
      ) : (
        <div className="row">
          {products.map((product) => (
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
                    style={{
                      height: "250px",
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
                    className="btn btn-outline-success"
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
      )}
    </div>
  );
}

export default Search;
