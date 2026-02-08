import { useState } from 'react';
import { Nav, Tab } from 'react-bootstrap';
import ProductGrid from './ProductGrid';
import { products } from '../../data/products';

const ProductTabs = () => {
    const [activeTab, setActiveTab] = useState('all');

    const filterProducts = (category) => {
        if (category === 'all') return products;
        return products.filter(product => product.category === category);
    };

    return (
        <section className="py-5">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-md-12">
                        <div className="bootstrap-tabs product-tabs">
                            <Tab.Container activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
                                <div className="tabs-header d-flex justify-content-between border-bottom my-5">
                                    <h3>Trending Products</h3>
                                    <Nav variant="tabs" id="nav-tab">
                                        <Nav.Item>
                                            <Nav.Link eventKey="all" className="text-uppercase fs-6">
                                                All
                                            </Nav.Link>
                                        </Nav.Item>
                                        <Nav.Item>
                                            <Nav.Link eventKey="fruits" className="text-uppercase fs-6">
                                                Fruits & Veges
                                            </Nav.Link>
                                        </Nav.Item>
                                        <Nav.Item>
                                            <Nav.Link eventKey="juices" className="text-uppercase fs-6">
                                                Juices
                                            </Nav.Link>
                                        </Nav.Item>
                                    </Nav>
                                </div>

                                <Tab.Content>
                                    <Tab.Pane eventKey="all">
                                        <ProductGrid products={filterProducts('all')} />
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="fruits">
                                        <ProductGrid products={filterProducts('fruits')} />
                                    </Tab.Pane>
                                    <Tab.Pane eventKey="juices">
                                        <ProductGrid products={filterProducts('juices')} />
                                    </Tab.Pane>
                                </Tab.Content>
                            </Tab.Container>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductTabs;
