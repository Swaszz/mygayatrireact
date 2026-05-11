import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from "react-router-dom";
function Header() {
  return (
    <>
      <nav id='navbar' className="navbar navbar-expand-lg ">
  <div className="container-fluid d-flex justify-content-between align-items-center">
    <a className="navbar-brand" href="#">Navbar</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse justify-content-end " id="navbarNav">
      <ul className="navbar-nav  gap-4">
        <li className="nav-item">
           <Link className="nav-link"to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/carrer">Carrer</Link>
        </li> 
        <li className="nav-item">
          <Link className="nav-link"to="/academics">Academic</Link>
        </li>
        <li className="nav-item">
           <Link className="nav-link" to="/enquiry">Enquiry</Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
      </>
  );
}

export default Header;