function Footer() {
  return (
     <footer id="footer" className="bg-dark text-light pt-5 pb-3 mt-5">

      <div className="container">

        <div className="row">

          <div className="col-md-4 mb-4">
            <h4>MyWebsite</h4>

            <p>
              We provide academic guidance,
              career support, and professional
              training services.
            </p>
          </div>

          <div className="col-md-4 mb-4">
            <h5>Quick Links</h5>

            <ul className="list-unstyled">

              <li>
                <a
                  href="/"
                  className="text-light text-decoration-none"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="/career"
                  className="text-light text-decoration-none"
                >
                  Career
                </a>
              </li>

              <li>
                <a
                  href="/academic"
                  className="text-light text-decoration-none"
                >
                  Academic
                </a>
              </li>

              <li>
                <a
                  href="/contact"
                  className="text-light text-decoration-none"
                >
                  Contact
                </a>
              </li>

            </ul>
          </div>

          <div className="col-md-4 mb-4">
            <h5>Contact Us</h5>

            <p>Email: info@gmail.com</p>

            <p>Phone: +91 9876543210</p>

            <p>Location: Hyderabad, India</p>
          </div>

        </div>

        <hr className="border-light" />

        <div className="text-center">
          <p className="mb-0">
            © 2026 MyWebsite. All Rights Reserved.
          </p>
        </div>

      </div>
      </footer>
  );
}

export default Footer;