import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/useCart";
import api from "../services/api";

function Checkout() {
  const [cartData, setCartData] = useState(null);
  const navigate = useNavigate();
  const { fetchCartCount } = useCart(); // Lấy hàm cập nhật

  useEffect(() => {
    api
      .get("/cart/")
      .then((response) => {
        if (response.data.orderitem_set.length === 0) {
          navigate("/cart"); // Nếu giỏ hàng trống thì quay lại
        } else {
          setCartData(response.data);
        }
      })
      .catch((error) => {
        console.error(error);
        if (error.response && error.response.status === 403) {
          navigate("/login");
        }
      });
  }, [navigate]);

  // Hàm cập nhật số lượng sản phẩm (Thêm/Bớt/Xóa)
  const updateItem = (productId, action) => {
    // Nếu action là 'delete', gọi API xóa
    const endpoint = action === "delete" ? "/cart/delete/" : "/cart/update/";
    const payload = action === "delete" ? { productId } : { productId, action };

    api
      .post(endpoint, payload)
      .then(() => {
        api.get("/cart/").then((response) => {
          if (response.data.orderitem_set.length === 0) {
            navigate("/cart");
          } else {
            setCartData(response.data);
          }
          fetchCartCount(); // Cập nhật Navbar
        });
      })
      .catch((error) => console.error(error));
  };
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // Chức năng đặt hàng sẽ được làm sau (tạo Order, ShippingAddress...)
    alert("Chức năng Đặt hàng đang được phát triển!");
  };

  if (!cartData)
    return (
      <div className="text-center mt-5">
        <h4>Đang tải...</h4>
      </div>
    );

  return (
    <div className="container my-4">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Trang chủ</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/cart">Giỏ hàng</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            Thanh toán
          </li>
        </ol>
      </nav>

      <div className="row">
        {/* Cột trái: Thông tin mua hàng */}
        <div className="col-lg-8">
          <div className="border rounded p-3 h-100">
            <h4 className="fw-semibold mb-3">Thông tin mua hàng</h4>
            <form onSubmit={handlePlaceOrder}>
              <div className="mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Nhập email"
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Nhập họ tên"
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Nhập số điện thoại"
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Nhập địa chỉ"
                  required
                />
              </div>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <select className="form-select">
                    <option>Chọn tỉnh</option>
                  </select>
                </div>
                <div className="col-md-4 mb-3">
                  <select className="form-select">
                    <option>Chọn quận</option>
                  </select>
                </div>
                <div className="col-md-4 mb-3">
                  <select className="form-select">
                    <option>Chọn phường</option>
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Ghi chú (tùy chọn)</label>
                <textarea className="form-control" rows="3"></textarea>
              </div>

              <h5 className="fw-semibold mt-4">Phương thức thanh toán</h5>
              <div className="list-group mb-4">
                <label className="list-group-item">
                  <input
                    className="form-check-input me-2"
                    type="radio"
                    name="payment"
                    defaultChecked
                  />
                  Thanh toán khi giao hàng (COD)
                </label>
                <label className="list-group-item">
                  <input
                    className="form-check-input me-2"
                    type="radio"
                    name="payment"
                  />
                  Chuyển khoản qua ngân hàng
                </label>
              </div>
            </form>
          </div>
        </div>

        {/* Cột phải: Tóm tắt đơn hàng */}
        <div className="col-lg-4">
          <div className="border rounded p-3 bg-light">
            <h5 className="fw-semibold mb-3">
              Đơn hàng ({cartData.get_cart_items} sản phẩm)
            </h5>

            {cartData.orderitem_set.map((item) => (
              <div key={item.id} className="cart-item d-flex mb-3">
                <img
                  src={`http://localhost:8000${item.product.ImageURL}`}
                  className="rounded me-3"
                  alt={item.product.name}
                  style={{ width: "80px", height: "80px", objectFit: "cover" }}
                />
                <div className="flex-grow-1">
                  <p className="mb-1 fw-semibold">{item.product.name}</p>

                  {/* Nút tăng/giảm số lượng và Xóa */}
                  <div className="d-flex align-items-center mb-1">
                    <button
                      onClick={() => updateItem(item.product.id, "remove")}
                      className="btn btn-sm btn-outline-secondary py-0 px-2"
                    >
                      -
                    </button>
                    <span className="mx-2 small fw-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateItem(item.product.id, "add")}
                      className="btn btn-sm btn-outline-secondary py-0 px-2"
                    >
                      +
                    </button>
                    <button
                      onClick={() => updateItem(item.product.id, "delete")}
                      className="btn btn-sm text-danger ms-3 p-0"
                    >
                      Xóa
                    </button>
                  </div>

                  <span className="text-decoration-line-through text-muted small d-block">
                    {item.product.original_price.toLocaleString("vi-VN")} VND
                  </span>
                  <small className="text-success">
                    {item.product.discount_price.toLocaleString("vi-VN")} VND
                  </small>
                </div>
              </div>
            ))}

            <div className="d-flex justify-content-between mb-3">
              <span>Tạm tính</span>
              <span className="fw-semibold">
                {cartData.get_cart_total.toLocaleString("vi-VN")} VND
              </span>
            </div>
            <div className="d-flex justify-content-between mb-3">
              <span>Phí vận chuyển</span>
              <span>-</span>
            </div>

            <hr />

            <div className="d-flex justify-content-between mb-3">
              <h5 className="fw-semibold">Tổng cộng</h5>
              <h5 className="fw-semibold text-danger">
                {cartData.get_cart_total.toLocaleString("vi-VN")} VND
              </h5>
            </div>

            <div className="d-flex justify-content-between">
              <Link to="/cart" className="btn btn-outline-secondary">
                Quay về giỏ hàng
              </Link>
              <button onClick={handlePlaceOrder} className="btn btn-dark">
                ĐẶT HÀNG
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
