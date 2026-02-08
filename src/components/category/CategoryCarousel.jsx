import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { categories } from '../../data/categories';

const CategoryCarousel = () => {
    return (
        <section className="py-5 overflow-hidden">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-md-12">
                        <div className="section-header d-flex flex-wrap justify-content-between mb-5">
                            <h2 className="section-title">Category</h2>
                            <div className="d-flex align-items-center">
                                <a href="#" className="btn-link text-decoration-none">View All Categories →</a>
                                <div className="swiper-buttons">
                                    <button className="swiper-prev category-carousel-prev btn btn-warning">❮</button>
                                    <button className="swiper-next category-carousel-next btn btn-warning">❯</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-12">
                        <Swiper
                            className="category-carousel"
                            modules={[Navigation]}
                            slidesPerView={6}
                            spaceBetween={30}
                            speed={500}
                            navigation={{
                                nextEl: '.category-carousel-next',
                                prevEl: '.category-carousel-prev',
                            }}
                            breakpoints={{
                                0: { slidesPerView: 2 },
                                768: { slidesPerView: 3 },
                                991: { slidesPerView: 4 },
                                1500: { slidesPerView: 6 },
                            }}
                        >
                            {categories.map(category => (
                                <SwiperSlide key={category.id}>
                                    <a href="#" className="nav-link category-item">
                                        <img src={category.icon} alt={category.name} />
                                        <h3 className="category-title">{category.name}</h3>
                                    </a>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CategoryCarousel;
