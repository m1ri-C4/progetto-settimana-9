//navbar statica, con search funzionante

import logo from "../../assets/netflix.logo.png";

import { Navbar, Nav, Container, Form } from "react-bootstrap";
import { NavLink } from "react-router";
import { FaBell, FaUser } from "react-icons/fa";

function Navigation({ query, changeQuery }) {
    return (
        <Navbar expand="lg" data-bs-theme="dark" className="netflix-navbar">
            <Container fluid>
                <Navbar.Brand as={NavLink} to='/'><img src={logo} alt="Netflix" width={100} /> </Navbar.Brand>
                <Navbar.Toggle aria-controls='basic-navbar-nav' />
                <Navbar.Collapse id='basic-navbar-nav'>
                    <Nav className='me-auto fw-bold'>
                        <NavLink to='/' className='nav-link'>Home</NavLink>
                        <NavLink to='/shows' className='nav-link'>TV Shows</NavLink>
                        <NavLink to='/movies' className='nav-link'>Movies</NavLink>
                        <NavLink to='/recently' className='nav-link'>Recently Added</NavLink>
                        <NavLink to='/list' className='nav-link'>My List</NavLink>
                    </Nav>
                    <Nav className="align-items-lg-center gap-0 gap-lg-3">
                        <Form className="d-flex netflix-search"
                            onSubmit={(e) => e.preventDefault()}>

                            <Form.Control
                                type="search"
                                placeholder="Search"
                                className="me-2"
                                aria-label="Search"
                                value={query}
                                onChange={(e) => changeQuery(e.target.value)}
                            />
                        </Form>
                        <Nav.Link>KIDS</Nav.Link>
                        <Nav.Link><FaBell /></Nav.Link>
                        <Nav.Link><FaUser /></Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Navigation;