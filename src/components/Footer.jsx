import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer footer-red mt-auto">
      <div className="container">
        <div className="row py-5">
          {/* Cột 1: Logo & Địa chỉ */}
          <div className="col-md-3 ps-6">
            <div className="brand-icon mb-2">
              <img src="/images/logo.png" alt="logo" />
            </div>
            <address className="small text-secondary">
              1-2-3 Shinjuku,
              <br />
              Tokyo, Japan. <br />
              160-0022
            </address>
            <p className="small text-secondary">contact@testmonter.site</p>
          </div>

          {/* Cột 2: Main Menu */}
          <div className="col-md-2">
            <h6 className="text-dark">Main menu</h6>
            <ul className="list-unstyled small">
              <li>
                <Link className="text-decoration-none text-secondary" to="#">
                  Link item
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-secondary" to="#">
                  Link item
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-secondary" to="#">
                  Link item
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-secondary" to="#">
                  Link item
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-secondary" to="#">
                  Link item
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 3: Misc */}
          <div className="col-md-2">
            <h6 className="text-dark">Misc</h6>
            <ul className="list-unstyled small">
              <li>
                <Link className="text-decoration-none text-secondary" to="#">
                  Link item
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-secondary" to="#">
                  Link item
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-secondary" to="#">
                  Link item
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-secondary" to="#">
                  Link item
                </Link>
              </li>
              <li>
                <Link className="text-decoration-none text-secondary" to="#">
                  Link item
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 4: Follow us (Mạng xã hội) */}
          <div className="col-md-5">
            <h6 className="text-dark">Follow us</h6>
            <div>
              <a
                href="#!"
                className="btn btn-sm px-md-3 btn-primary rounded-pill d-inline-flex align-items-center mb-2"
              >
                <i className="bi bi-facebook me-md-2"></i>
                <span className="d-md-block d-none">Facebook</span>
              </a>
              <a
                href="#!"
                className="btn btn-sm px-md-3 btn-info rounded-pill d-inline-flex align-items-center mb-2 ms-2"
              >
                <i className="bi bi-twitter me-md-2"></i>
                <span className="d-md-block d-none">Twitter</span>
              </a>
              <a
                href="#!"
                className="btn btn-sm px-md-3 btn-danger rounded-pill d-inline-flex align-items-center mb-2 ms-2"
              >
                <i className="bi bi-youtube me-md-2"></i>
                <span className="d-md-block d-none">Youtube</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Phần Copyright */}
      <div className="copy-right text-bg-light py-4 border-top border-light">
        <div className="container">
          <div className="row text-center text-dark small">
            <p className="m-0 small">© Copyright by Test Monter!</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
