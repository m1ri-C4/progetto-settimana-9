// footer statico 

import { Container, Row, Col, Button } from "react-bootstrap";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function Footer() {
    return (
        <footer className="netflix-footer py-5  bg-dark">
            <Container className="footer-container">
                <div className="d-flex gap-3 mb-3">
                    <FaFacebook />
                    <FaInstagram />
                    <FaTwitter />
                    <FaYoutube />
                </div>

                <Row>
                    <Col xs={12} md={3}>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#" className="footer-link"> Audio and Subtitles</a></li>
                            <li className="mb-2"><a href="#" className="footer-link">Media Center</a></li>
                            <li className="mb-2"><a href="#" className="footer-link">Privacy</a></li>
                            <li className="mb-2"><a href="#" className="footer-link">Contact us</a></li>
                        </ul>
                        <Button variant="outline-secondary" size="sm" className="rounded-0 mt-2 mb-3 service-code">Service Code </Button>
                        <p className="copyright mb-0"> © 1997-2026 Netflix, Inc.</p>
                    </Col>

                    <Col xs={12} md={3}>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#" className="footer-link">Audio Description</a></li>
                            <li className="mb-2"><a href="#" className="footer-link">Investor Relations</a></li>
                            <li className="mb-2"><a href="#" className="footer-link">Legal Notices</a></li>
                        </ul>
                    </Col>

                    <Col xs={12} md={3}>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#" className="footer-link">Help Center</a></li>
                            <li className="mb-2"><a href="#" className="footer-link">Jobs</a></li>
                            <li className="mb-2"><a href="#" className="footer-link">Cookie Preferences</a></li>
                        </ul>
                    </Col>

                    <Col xs={12} md={3}>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#" className="footer-link">Gift Cards</a></li>
                            <li className="mb-2"><a href="#" className="footer-link">Terms of Use</a></li>
                            <li className="mb-2"><a href="#" className="footer-link">Corporate Information</a></li>
                        </ul>
                    </Col>

                </Row>
            </Container>
        </footer>
    );
}

export default Footer;