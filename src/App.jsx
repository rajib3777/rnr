import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HeroSlider from './components/hero/HeroSlider';
import PromoBanners from './components/hero/PromoBanners';
import CategoryCarousel from './components/category/CategoryCarousel';
import BrandCarousel from './components/brand/BrandCarousel';
import ProductTabs from './components/products/ProductTabs';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
    return (
        <CartProvider>
            <WishlistProvider>
                <div className="App">
                    <Header />

                    <section className="py-3" style={{ backgroundImage: 'url(/src/assets/images/background-pattern.jpg)', backgroundRepeat: 'no-repeat', backgroundSize: 'cover' }}>
                        <div className="container-fluid">
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="banner-blocks">
                                        <HeroSlider />
                                        <PromoBanners />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <CategoryCarousel />
                    <BrandCarousel />
                    <ProductTabs />
                    <Footer />
                </div>
            </WishlistProvider>
        </CartProvider>
    );
}

export default App;
