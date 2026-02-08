import { useState } from 'react';
import { Container, Row, Col, Form, Dropdown, Offcanvas } from 'react-bootstrap';
import { useCart } from '../../context/CartContext';
import CartOffcanvas from '../cart/CartOffcanvas';
import SearchOffcanvas from '../search/SearchOffcanvas';

const Header = () => {
    const { getCartTotal } = useCart();
    const [showCart, setShowCart] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [showMenu, setShowMenu] = useState(false);

    return (
        <>
            <header>
                <Container fluid>
                    <Row className="py-3 border-bottom">
                        <Col sm={4} lg={3} className="text-center text-sm-start">
                            <div className="main-logo">
                                <a href="/">
                                    <img src="/src/assets/images/logo.png" alt="logo" className="img-fluid" />
                                </a>
                            </div>
                        </Col>

                        <Col sm={6} lg={5} className="d-none d-lg-block">
                            <div className="search-bar row bg-light p-2 my-2 rounded-4">
                                <div className="col-md-4 d-none d-md-block">
                                    <Form.Select className="border-0 bg-transparent">
                                        <option>All Categories</option>
                                        <option>Groceries</option>
                                        <option>Drinks</option>
                                        <option>Chocolates</option>
                                    </Form.Select>
                                </div>
                                <div className="col-11 col-md-7">
                                    <Form className="text-center">
                                        <Form.Control
                                            type="text"
                                            className="border-0 bg-transparent"
                                            placeholder="Search for more than 20,000 products"
                                        />
                                    </Form>
                                </div>
                                <div className="col-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                                        <path fill="currentColor" d="M21.71 20.29L18 16.61A9 9 0 1 0 16.61 18l3.68 3.68a1 1 0 0 0 1.42 0a1 1 0 0 0 0-1.39ZM11 18a7 7 0 1 1 7-7a7 7 0 0 1-7 7Z" />
                                    </svg>
                                </div>
                            </div>
                        </Col>

                        <Col sm={8} lg={4} className="d-flex justify-content-end gap-5 align-items-center mt-4 mt-sm-0 justify-content-center justify-content-sm-end">
                            <div className="support-box text-end d-none d-xl-block">
                                <span className="fs-6 text-muted">For Support?</span>
                                <h5 className="mb-0">+980-34984089</h5>
                            </div>

                            <ul className="d-flex justify-content-end list-unstyled m-0">
                                <li>
                                    <a href="#" className="rounded-circle bg-light p-2 mx-1">
                                        <svg width="24" height="24" viewBox="0 0 24 24">
                                            <path fill="currentColor" d="M15.71 12.71a6 6 0 1 0-7.42 0a10 10 0 0 0-6.22 8.18a1 1 0 0 0 2 .22a8 8 0 0 1 15.9 0a1 1 0 0 0 1 .89h.11a1 1 0 0 0 .88-1.1a10 10 0 0 0-6.25-8.19ZM12 12a4 4 0 1 1 4-4a4 4 0 0 1-4 4Z" />
                                        </svg>
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="rounded-circle bg-light p-2 mx-1">
                                        <svg width="24" height="24" viewBox="0 0 24 24">
                                            <path fill="currentColor" d="M20.16 4.61A6.27 6.27 0 0 0 12 4a6.27 6.27 0 0 0-8.16 9.48l7.45 7.45a1 1 0 0 0 1.42 0l7.45-7.45a6.27 6.27 0 0 0 0-8.87Zm-1.41 7.46L12 18.81l-6.75-6.74a4.28 4.28 0 0 1 3-7.3a4.25 4.25 0 0 1 3 1.25a1 1 0 0 0 1.42 0a4.27 4.27 0 0 1 6 6.05Z" />
                                        </svg>
                                    </a>
                                </li>
                                <li className="d-lg-none">
                                    <a href="#" className="rounded-circle bg-light p-2 mx-1" onClick={() => setShowCart(true)}>
                                        <svg width="24" height="24" viewBox="0 0 24 24">
                                            <path fill="currentColor" d="M8.5 19a1.5 1.5 0 1 0 1.5 1.5A1.5 1.5 0 0 0 8.5 19ZM19 16H7a1 1 0 0 1 0-2h8.491a3.013 3.013 0 0 0 2.885-2.176l1.585-5.55A1 1 0 0 0 19 5H6.74a3.007 3.007 0 0 0-2.82-2H3a1 1 0 0 0 0 2h.921a1.005 1.005 0 0 1 .962.725l.155.545v.005l1.641 5.742A3 3 0 0 0 7 18h12a1 1 0 0 0 0-2Zm-1.326-9l-1.22 4.274a1.005 1.005 0 0 1-.963.726H8.754l-.255-.892L7.326 7ZM16.5 19a1.5 1.5 0 1 0 1.5 1.5a1.5 1.5 0 0 0-1.5-1.5Z" />
                                        </svg>
                                    </a>
                                </li>
                                <li className="d-lg-none">
                                    <a href="#" className="rounded-circle bg-light p-2 mx-1" onClick={() => setShowSearch(true)}>
                                        <svg width="24" height="24" viewBox="0 0 24 24">
                                            <path fill="currentColor" d="M21.71 20.29L18 16.61A9 9 0 1 0 16.61 18l3.68 3.68a1 1 0 0 0 1.42 0a1 1 0 0 0 0-1.39ZM11 18a7 7 0 1 1 7-7a7 7 0 0 1-7 7Z" />
                                        </svg>
                                    </a>
                                </li>
                            </ul>

                            <div className="cart text-end d-none d-lg-block">
                                <button
                                    className="border-0 bg-transparent d-flex flex-column gap-2 lh-1"
                                    type="button"
                                    onClick={() => setShowCart(true)}
                                >
                                    <span className="fs-6 text-muted">Your Cart</span>
                                    <span className="cart-total fs-5 fw-bold">${getCartTotal().toFixed(2)}</span>
                                </button>
                            </div>
                        </Col>
                    </Row>

                    <Row className="py-3">
                        <div className="d-flex justify-content-center justify-content-sm-between align-items-center">
                            <nav className="main-menu d-flex navbar navbar-expand-lg">
                                <button
                                    className="navbar-toggler"
                                    type="button"
                                    onClick={() => setShowMenu(true)}
                                >
                                    <span className="navbar-toggler-icon"></span>
                                </button>

                                <Offcanvas show={showMenu} onHide={() => setShowMenu(false)} placement="end">
                                    <Offcanvas.Header closeButton>
                                    </Offcanvas.Header>
                                    <Offcanvas.Body>
                                        <Form.Select className="filter-categories border-0 mb-0 me-5">
                                            <option>Shop by Departments</option>
                                            <option>Groceries</option>
                                            <option>Drinks</option>
                                            <option>Chocolates</option>
                                        </Form.Select>

                                        <ul className="navbar-nav justify-content-end menu-list list-unstyled d-flex gap-md-3 mb-0">
                                            <li className="nav-item active">
                                                <a href="#women" className="nav-link">Women</a>
                                            </li>
                                            <li className="nav-item">
                                                <a href="#men" className="nav-link">Men</a>
                                            </li>
                                            <li className="nav-item">
                                                <a href="#kids" className="nav-link">Kids</a>
                                            </li>
                                            <li className="nav-item">
                                                <a href="#accessories" className="nav-link">Accessories</a>
                                            </li>
                                            <li className="nav-item">
                                                <a href="#brand" className="nav-link">Brand</a>
                                            </li>
                                            <li className="nav-item">
                                                <a href="#sale" className="nav-link">Sale</a>
                                            </li>
                                            <li className="nav-item">
                                                <a href="#blog" className="nav-link">Blog</a>
                                            </li>
                                        </ul>
                                    </Offcanvas.Body>
                                </Offcanvas>

                                <div className="d-none d-lg-block">
                                    <Form.Select className="filter-categories border-0 mb-0 me-5">
                                        <option>Shop by Departments</option>
                                        <option>Groceries</option>
                                        <option>Drinks</option>
                                        <option>Chocolates</option>
                                    </Form.Select>

                                    <ul className="navbar-nav justify-content-end menu-list list-unstyled d-flex gap-md-3 mb-0" style={{ display: 'inline-flex' }}>
                                        <li className="nav-item">
                                            <a href="#women" className="nav-link">Women</a>
                                        </li>
                                        <li className="nav-item">
                                            <a href="#men" className="nav-link">Men</a>
                                        </li>
                                        <li className="nav-item">
                                            <a href="#kids" className="nav-link">Kids</a>
                                        </li>
                                        <li className="nav-item">
                                            <a href="#accessories" className="nav-link">Accessories</a>
                                        </li>
                                        <li className="nav-item">
                                            <a href="#brand" className="nav-link">Brand</a>
                                        </li>
                                        <li className="nav-item">
                                            <a href="#sale" className="nav-link">Sale</a>
                                        </li>
                                        <li className="nav-item">
                                            <a href="#blog" className="nav-link">Blog</a>
                                        </li>
                                    </ul>
                                </div>
                            </nav>
                        </div>
                    </Row>
                </Container>
            </header>

            <CartOffcanvas show={showCart} handleClose={() => setShowCart(false)} />
            <SearchOffcanvas show={showSearch} handleClose={() => setShowSearch(false)} />
        </>
    );
};

export default Header;
