import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const ProductCard = ({ product }) => {
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    const handleAddToCart = () => {
        addToCart(product, quantity);
    };

    const incrementQuantity = () => {
        setQuantity(prev => prev + 1);
    };

    const decrementQuantity = () => {
        if (quantity > 1) {
            setQuantity(prev => prev - 1);
        }
    };

    return (
        <div className="col">
            <div className="product-item">
                {product.discount > 0 && (
                    <span className="badge bg-success position-absolute m-3">-{product.discount}%</span>
                )}
                <a
                    href="#"
                    className="btn-wishlist"
                    onClick={(e) => {
                        e.preventDefault();
                        toggleWishlist(product);
                    }}
                    style={{ color: isInWishlist(product.id) ? '#f03838' : 'inherit' }}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M20.16 4.61A6.27 6.27 0 0 0 12 4a6.27 6.27 0 0 0-8.16 9.48l7.45 7.45a1 1 0 0 0 1.42 0l7.45-7.45a6.27 6.27 0 0 0 0-8.87Zm-1.41 7.46L12 18.81l-6.75-6.74a4.28 4.28 0 0 1 3-7.3a4.25 4.25 0 0 1 3 1.25a1 1 0 0 0 1.42 0a4.27 4.27 0 0 1 6 6.05Z" />
                    </svg>
                </a>
                <figure>
                    <a href="#" title={product.name}>
                        <img src={product.image} className="tab-image" alt={product.name} />
                    </a>
                </figure>
                <h3>{product.name}</h3>
                <span className="qty">{product.qty}</span>
                <span className="rating">
                    <svg width="24" height="24" className="text-primary">
                        <path fill="currentColor" d="M7.953 3.788a.5.5 0 0 0-.906 0L6.08 5.85l-2.154.33a.5.5 0 0 0-.283.843l1.574 1.613l-.373 2.284a.5.5 0 0 0 .736.518l1.92-1.063l1.921 1.063a.5.5 0 0 0 .736-.519l-.373-2.283l1.574-1.613a.5.5 0 0 0-.283-.844L8.921 5.85l-.968-2.062Z" />
                    </svg> {product.rating}
                </span>
                <span className="price">৳{product.price.toLocaleString('en-BD')}</span>
                <div className="d-flex align-items-center justify-content-between">
                    <div className="input-group product-qty">
                        <span className="input-group-btn">
                            <button
                                type="button"
                                className="quantity-left-minus btn btn-danger btn-number"
                                onClick={decrementQuantity}
                            >
                                <svg width="16" height="16">
                                    <path fill="currentColor" d="M19 11H5a1 1 0 0 0 0 2h14a1 1 0 0 0 0-2Z" />
                                </svg>
                            </button>
                        </span>
                        <input
                            type="text"
                            id="quantity"
                            name="quantity"
                            className="form-control input-number"
                            value={quantity}
                            readOnly
                        />
                        <span className="input-group-btn">
                            <button
                                type="button"
                                className="quantity-right-plus btn btn-success btn-number"
                                onClick={incrementQuantity}
                            >
                                <svg width="16" height="16">
                                    <path fill="currentColor" d="M19 11h-6V5a1 1 0 0 0-2 0v6H5a1 1 0 0 0 0 2h6v6a1 1 0 0 0 2 0v-6h6a1 1 0 0 0 0-2Z" />
                                </svg>
                            </button>
                        </span>
                    </div>
                    <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); handleAddToCart(); }}>
                        Add to Cart
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
