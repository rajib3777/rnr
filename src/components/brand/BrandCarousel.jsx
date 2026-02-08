import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { brands } from '../../data/brands';
import { Card, Row, Col } from 'react-bootstrap';

const BrandCarousel = () => {
    return (
        <section className="py-5 overflow-hidden">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-md-12">
                        <div className="section-header d-flex flex-wrap justify-content-between mb-5">
                            <h2 className="section-title">Newly Arrived Brands</h2>
                            <div className="d-flex align-items-center">
                                <a href="#" className="btn-link text-decoration-none">View All Categories →</a>
                                <div className="swiper-buttons">
                                    <button className="swiper-prev brand-carousel-prev btn btn-warning">❮</button>
                                    <button className="swiper-next brand-carousel-next btn btn-warning">❯</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-12">
                        <Swiper
                            className="brand-carousel"
                            modules={[Navigation]}
                            slidesPerView={4}
                            spaceBetween={30}
                            speed={500}
                            navigation={{
                                nextEl: '.brand-carousel-next',
                                prevEl: '.brand-carousel-prev',
                            }}
                            breakpoints={{
                                0: { slidesPerView: 2 },
                                768: { slidesPerView: 2 },
                                991: { slidesPerView: 3 },
                                1500: { slidesPerView: 4 },
                            }}
                        >
                            {brands.map(brand => (
                                <SwiperSlide key={brand.id}>
                                    <Card className="mb-3 p-3 rounded-4 shadow border-0">
                                        <Row className="g-0">
                                            <Col md={4}>
                                                <img src={brand.image} className="img-fluid rounded" alt={brand.title} />
                                            </Col>
                                            <Col md={8}>
                                                <Card.Body className="py-0">
                                                    <p className="text-muted mb-0">{brand.subtitle}</p>
                                                    <Card.Title as="h5">{brand.title}</Card.Title>
                                                </Card.Body>
                                            </Col>
                                        </Row>
                                    </Card>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BrandCarousel;
