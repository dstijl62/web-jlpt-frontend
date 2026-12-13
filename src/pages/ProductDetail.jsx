import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/useCart"; // Import useCart

function ProductDetail() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const productId = queryParams.get("id");

  const { fetchCartCount } = useCart(); // Lấy hàm cập nhật Navbar

  useEffect(() => {
    if (productId) {
      api
        .get(`/products/${productId}/`)
        .then((response) => {
          setProduct(response.data);
          setLoading(false);
        })
        .catch((error) => {
          console.error(error);
          setLoading(false);
        });
    }
  }, [productId]);

  const addToCart = () => {
    if (!productId) return;

    api
      .post("/cart/update/", { productId: productId, action: "add" })
      .then(() => {
        setMessage("Đã thêm vào giỏ hàng thành công!");
        setTimeout(() => setMessage(""), 3000);
        fetchCartCount(); // Cập nhật Navbar không cần F5
      })
      .catch((error) => {
        if (error.response && error.response.status === 403) {
          navigate("/login");
        } else {
          setMessage("Có lỗi xảy ra khi thêm vào giỏ hàng.");
        }
      });
  };

  if (loading)
    return (
      <div className="text-center mt-5">
        <h4>Đang tải...</h4>
      </div>
    );
  if (!product)
    return (
      <div className="text-center mt-5">
        <h4>Không tìm thấy sản phẩm.</h4>
      </div>
    );

  return (
    <div className="container mt-5">
      {message && <div className="alert alert-success">{message}</div>}

      <div className="row">
        <div className="col-md-6 mb-4">
          <img
            src={`http://localhost:8000${product.ImageURL}`}
            alt={product.name}
            className="img-fluid rounded product-image-detail"
          />
        </div>

        <div className="col-md-6">
          <h2 className="mb-3">{product.name}</h2>

          <div className="mb-3">
            <span className="h4 text-success me-2">
              {product.discount_price.toLocaleString("vi-VN")} VND
            </span>
            <span className="text-muted">
              <s>{product.original_price.toLocaleString("vi-VN")} VND</s>
            </span>
          </div>

          <div className="mb-3">
            <i className="bi bi-star-fill text-warning"></i>
            <i className="bi bi-star-fill text-warning"></i>
            <i className="bi bi-star-fill text-warning"></i>
            <i className="bi bi-star-fill text-warning"></i>
            <i className="bi bi-star-half text-warning"></i>
            <span className="ms-2">8.5 (120 reviews)</span>
          </div>

          <p className="mb-4">{product.desc}</p>

          <button
            onClick={addToCart}
            className="btn btn-outline-success btn-lg mb-3 me-2"
          >
            <i className="bi bi-cart-plus"></i> Thêm vào giỏ hàng
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
