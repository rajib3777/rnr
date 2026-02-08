import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const HeroSlider = () => {
    return (
        <div className="banner-ad large bg-info block-1">
            <Swiper
                className="main-swiper"
                modules={[Pagination]}
                speed={500}
                pagination={{
                    clickable: true,
                }}
            >
                <SwiperSlide>
                    <div className="row banner-content p-5">
                        <div className="content-wrapper col-md-7">
                            <div className="categories my-3">100% natural</div>
                            <h3 className="display-4">Fresh Smoothie & Summer Juice</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Dignissim massa diam elementum.</p>
                            <a href="#" className="btn btn-outline-dark btn-lg text-uppercase fs-6 rounded-1 px-4 py-3 mt-3">
                                Shop Now
                            </a>
                        </div>
                        <div className="img-wrapper col-md-5">
                            <img src="/src/assets/images/product-thumb-1.png" className="img-fluid" alt="Summer Juice" />
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="row banner-content p-5">
                        <div className="content-wrapper col-md-7">
                            <div className="categories mb-3 pb-3">100% natural</div>
                            <h3 className="banner-title">Fresh Smoothie & Summer Juice</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Dignissim massa diam elementum.</p>
                            <a href="#" className="btn btn-outline-dark btn-lg text-uppercase fs-6 rounded-1">
                                Shop Collection
                            </a>
                        </div>
                        <div className="img-wrapper col-md-5">
                            <img src="/src/assets/images/product-thumb-1.png" className="img-fluid" alt="Smoothie" />
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="row banner-content p-5">
                        <div className="content-wrapper col-md-7">
                            <div className="categories mb-3 pb-3">100% natural</div>
                            <h3 className="banner-title">Heinz Tomato Ketchup</h3>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Dignissim massa diam elementum.</p>
                            <a href="#" className="btn btn-outline-dark btn-lg text-uppercase fs-6 rounded-1">
                                Shop Collection
                            </a>
                        </div>
                        <div className="img-wrapper col-md-5">
                            <img src="/src/assets/images/product-thumb-2.png" className="img-fluid" alt="Ketchup" />
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    );
};

export default HeroSlider;
