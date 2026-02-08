import { Offcanvas, Button } from 'react-bootstrap';
import { useCart } from '../../context/CartContext';

const CartOffcanvas = ({ show, handleClose }) => {
    const { cartItems, getCartTotal, updateQuantity, removeFromCart } = useCart();

    return (
        <Offcanvas show={show} onHide={handleClose} placement="end">
            <Offcanvas.Header closeButton className="justify-content-center">
            </Offcanvas.Header>
            <Offcanvas.Body>
                <div className="order-md-last">
                    <h4 className="d-flex justify-content-between align-items-center mb-3">
                        <span className="text-primary">Your cart</span>
                        <span className="badge bg-primary rounded-pill">{cartItems.length}</span>
                    </h4>
                    <ul className="list-group mb-3">
                        {cartItems.length === 0 ? (
                            <li className="list-group-item">Your cart is empty</li>
                        ) : (
                            cartItems.map(item => (
                                <li key={item.id} className="list-group-item d-flex justify-content-between lh-sm">
                                    <div>
                                        <h6 className="my-0">{item.name}</h6>
                                        <small className="text-body-secondary">Qty: {item.quantity}</small>
                                    </div>
                                    <span className="text-body-secondary">${(item.price * item.quantity).toFixed(2)}</span>
                                </li>
                            ))
                        )}
                        {cartItems.length > 0 && (
                            <li className="list-group-item d-flex justify-content-between">
                                <span>Total (USD)</span>
                                <strong>${getCartTotal().toFixed(2)}</strong>
                            </li>
                        )}
                    </ul>

                    <Button className="w-100 btn-primary btn-lg" type="submit" disabled={cartItems.length === 0}>
                        Continue to checkout
                    </Button>
                </div>
            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default CartOffcanvas;
