export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a className="brand brand-light" href="#home">
            <span className="brand-mark" aria-hidden="true">✚</span>
            <span>Medicare<span className="brand-dot">+</span></span>
          </a>
          <p>Compassionate, connected healthcare designed around you and your family.</p>
        </div>
        <div><h3>Quick links</h3><a href="#about">About us</a><a href="#services">Services</a><a href="#doctors">Our doctors</a></div>
        <div><h3>Patient services</h3><a href="#appointment">Book appointment</a><a href="#login">Patient login</a><a href="#services">Medical records</a></div>
        <div><h3>Contact</h3><p>+1 (555) 123-4567</p><p>care@medicare.com</p><p>24 Central Avenue, Health City</p></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 Medicare+. All rights reserved.</span><span>Privacy Policy · Terms of Service</span></div>
    </footer>
  );
}
