import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/useCart";
import "./Cart.css"; // Import CSS cho giỏ hàng

function Cart() {
  const [cartData, setCartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { fetchCartCount } = useCart(); // Lấy hàm cập nhật từ Context

  // Hàm lấy dữ liệu giỏ hàng
  const fetchCart = () => {
    api
      .get("/cart/")
      .then((response) => {
        setCartData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Lỗi lấy giỏ hàng:", error);
        setLoading(false);
        if (error.response && error.response.status === 403) {
          navigate("/login"); // Nếu chưa đăng nhập thì chuyển về login
        }
      });
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Hàm cập nhật số lượng (Thêm/Bớt)
  const updateItem = (productId, action) => {
    api
      .post("/cart/update/", { productId, action })
      .then(() => {
        fetchCart(); // Tải lại giỏ hàng sau khi cập nhật
        fetchCartCount(); // Cập nhật số lượng trên Navbar
      })
      .catch((error) => console.error(error));
  };

  // Hàm xóa sản phẩm
  const deleteItem = (productId) => {
    if (window.confirm("Bạn có chắc muốn xóa sản phẩm này khỏi giỏ hàng?")) {
      api
        .post("/cart/delete/", { productId })
        .then(() => {
          fetchCart();
          fetchCartCount(); // Cập nhật số lượng trên Navbar
        })
        .catch((error) => console.error(error));
    }
  };

  if (loading)
    return (
      <div className="text-center mt-5">
        <h4>Đang tải giỏ hàng...</h4>
      </div>
    );

  if (!cartData)
    return (
      <div className="text-center mt-5">
        <h4>Vui lòng đăng nhập để xem giỏ hàng.</h4>
      </div>
    );

  // Nếu giỏ hàng trống
  if (cartData.orderitem_set.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h4>Giỏ hàng của bạn đang trống!</h4>
        <Link to="/" className="btn btn-primary mt-3">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Trang chủ</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            Giỏ hàng
          </li>
        </ol>
      </nav>

      <h4 className="mb-4 fw-semibold">Giỏ hàng của bạn</h4>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead className="table-light">
            <tr>
              <th scope="col">Thông tin sản phẩm</th>
              <th scope="col" className="text-center">
                Đơn giá
              </th>
              <th scope="col" className="text-center">
                Số lượng
              </th>
              <th scope="col" className="text-end">
                Thành tiền
              </th>
            </tr>
          </thead>
          <tbody>
            {cartData.orderitem_set.map((item) => (
              <tr key={item.id}>
                <td>
                  <div className="cart-item d-flex align-items-center">
                    <img
                      src={`http://localhost:8000${item.product.ImageURL}`}
                      className="img-thumbnail me-3"
                      alt={item.product.name}
                    />
                    <div>
                      <h6 className="mb-1 fw-semibold">{item.product.name}</h6>
                      <small className="text-muted">Mô tả sản phẩm</small>
                      <br />
                      <button
                        onClick={() => deleteItem(item.product.id)}
                        className="btn btn-link text-danger small p-0 text-decoration-none"
                      >
                        Xóa
                      </button>
                    </div>
                  </div>
                </td>
                <td className="text-center">
                  <span className="text-decoration-line-through text-muted small">
                    {item.product.original_price.toLocaleString("vi-VN")} VND
                  </span>
                  <br />
                  <span className="fw-semibold text-danger">
                    {item.product.discount_price.toLocaleString("vi-VN")} VND
                  </span>
                </td>
                <td className="text-center">
                  <div className="quantity-wrapper d-flex justify-content-center align-items-center">
                    <button
                      onClick={() => updateItem(item.product.id, "remove")}
                      className="btn btn-light btn-remove"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      value={item.quantity}
                      min="1"
                      className="quantity-input text-center"
                      readOnly
                    />
                    <button
                      onClick={() => updateItem(item.product.id, "add")}
                      className="btn btn-light btn-add"
                    >
                      +
                    </button>
                  </div>
                </td>
                <td className="text-end text-danger fw-semibold">
                  {item.total_price.toLocaleString("vi-VN")} VND
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="row justify-content-end mt-4">
        <div className="col-lg-4">
          <div className="p-3 rounded bg-light">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-semibold mb-0">Tổng tiền:</h5>
              <h5 className="fw-semibold text-success mb-0">
                {cartData.get_cart_total.toLocaleString("vi-VN")} VND
              </h5>
            </div>

            <button
              className="btn btn-warning w-100 py-1 fw-semibold rounded-1"
              onClick={() => navigate("/checkout")}
            >
              Thanh toán
            </button>
          </div>
        </div>
      </div>
      <p className="text-muted mt-3">Không có voucher nào khả dụng.</p>
    </div>
  );
}

export default Cart;
