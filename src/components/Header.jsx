import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

function Header() {
  return (
    <Navbar id="home" expand="lg" className="bg-body-tertiary border-bottom">
      <Container>
        <Navbar.Brand href="#home">Course Catalog</Navbar.Brand>

        <Navbar.Toggle aria-controls="course-navbar" />

        <Navbar.Collapse id="course-navbar">
          <Nav className="ms-auto">
            <Nav.Link href="#courses">Courses</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;