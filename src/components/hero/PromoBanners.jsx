const PromoBanners = () => {
    return (
        <>
            <div className="banner-ad bg-success-subtle block-2" style={{ background: 'url(/src/assets/images/ad-image-1.png) no-repeat', backgroundPosition: 'right bottom' }}>
                <div className="row banner-content p-5">
                    <div className="content-wrapper col-md-7">
                        <div className="categories sale mb-3 pb-3">20% off</div>
                        <h3 className="banner-title">Fruits & Vegetables</h3>
                        <a href="#" className="d-flex align-items-center nav-link">
                            Shop Collection
                            <svg width="24" height="24">
                                <path fill="currentColor" d="M17.92 11.62a1 1 0 0 0-.21-.33l-5-5a1 1 0 0 0-1.42 1.42l3.3 3.29H7a1 1 0 0 0 0 2h7.59l-3.3 3.29a1 1 0 0 0 0 1.42a1 1 0 0 0 1.42 0l5-5a1 1 0 0 0 .21-.33a1 1 0 0 0 0-.76Z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            <div className="banner-ad bg-danger block-3" style={{ background: 'url(/src/assets/images/ad-image-2.png) no-repeat', backgroundPosition: 'right bottom' }}>
                <div className="row banner-content p-5">
                    <div className="content-wrapper col-md-7">
                        <div className="categories sale mb-3 pb-3">15% off</div>
                        <h3 className="item-title">Baked Products</h3>
                        <a href="#" className="d-flex align-items-center nav-link">
                            Shop Collection
                            <svg width="24" height="24">
                                <path fill="currentColor" d="M17.92 11.62a1 1 0 0 0-.21-.33l-5-5a1 1 0 0 0-1.42 1.42l3.3 3.29H7a1 1 0 0 0 0 2h7.59l-3.3 3.29a1 1 0 0 0 0 1.42a1 1 0 0 0 1.42 0l5-5a1 1 0 0 0 .21-.33a1 1 0 0 0 0-.76Z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PromoBanners;
