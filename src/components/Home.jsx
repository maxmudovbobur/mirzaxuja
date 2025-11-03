import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from "../utils/useProducts";
import ProductGrid from "./ProductGrid";
import "../styles/Home.css";

const Home = () => {
  const { products, loading } = useProducts();
  const featuredProducts = products.slice(0, 8);
  const bestSellers = products.slice(2, 6);

  const stats = [
    { number: '10,000+', label: 'Mamnun mijoz' },
    { number: '15+', label: 'Yillik tajriba' },
    { number: '500+', label: 'Mahsulot turlari' },
    { number: '24/7', label: 'Qo\'llab-quvvatlash' }
  ];

  const categories = [
    { name: 'Divanlar', icon: '🛋️', count: '50+', link: '/category/divan' },
    { name: 'Stollar', icon: '🪑', count: '80+', link: '/category/stol' },
    { name: 'Kreslolar', icon: '💺', count: '45+', link: '/category/kreslo' },
    { name: 'Shifonerlar', icon: '🚪', count: '30+', link: '/category/shifoner' },
    { name: 'Stullar', icon: '🪑', count: '120+', link: '/category/stul' },
    { name: 'Yotoq mebellari', icon: '🛏️', count: '25+', link: '/category/yotoq' }
  ];

  const features = [
    {
      icon: '🚚',
      title: 'Tez Yetkazib Berish',
      description: 'Toshkent bo\'ylab 1-2 kun, viloyatlarga 3-5 kun ichida yetkazib berish'
    },
    {
      icon: '✅',
      title: 'Sifat Kafolati',
      description: 'Barcha mahsulotlarimiz xalqaro standartlar asosida sertifikatlangan'
    },
    {
      icon: '💳',
      title: 'Qulay To\'lov',
      description: 'Naqd, karta, click, payme va bo\'lib-bo\'lib to\'lov imkoniyati'
    },
    {
      icon: '🛠️',
      title: 'Bepul O\'rnatish',
      description: 'Barcha mebellarni bepul yig\'ib beramiz va o\'rnatamiz'
    },
    {
      icon: '↩️',
      title: 'Qaytarish Kafolati',
      description: '30 kun ichida mahsulotni qaytarish va pulni qaytarish imkoniyati'
    },
    {
      icon: '🛡️',
      title: '2 Yil Kafolat',
      description: 'Barcha mebellarimiz 24 oy kafolat bilan beriladi'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Uyingizga <span className="highlight">Zamonaviy</span> va <span className="highlight">Qulay</span> Mebellar
              </h1>
              <p className="hero-description">
                15 yillik tajriba va 10,000+ mamnun mijoz ishonchi. Uyingizni biz bilan yangilang va hayotingizni qulaylashtiring!
              </p>
              <div className="hero-actions">
                <Link to="/products" className="btn btn-primary hero-btn">
                  🛍️ Mahsulotlarni Ko'rish
                </Link>
                <Link to="/about" className="btn btn-secondary hero-btn">
                  ℹ️ Biz Haqimizda
                </Link>
              </div>
              <div className="hero-stats">
                {stats.map((stat, index) => (
                  <div key={index} className="hero-stat">
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-visual">
              <div className="floating-card card-1">
                <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300" alt="Modern Sofa" />
                <div className="card-badge">🔥 Yangi Mahsulot</div>
              </div>
              <div className="floating-card card-2">
                <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=250" alt="Comfortable Chair" />
                <div className="card-badge">💫 Mashhur</div>
              </div>
              <div className="floating-card card-3">
                <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=280" alt="Office Table" />
                <div className="card-badge">⭐ Sotuvlar Lideri</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">🏷️ Kategoriyalar</h2>
            <p className="section-subtitle">Har qanday xonangiz uchun mukammal mebel</p>
          </div>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <Link key={index} to={category.link} className="category-card">
                <div className="category-icon">{category.icon}</div>
                <div className="category-info">
                  <h3>{category.name}</h3>
                  <span className="category-count">{category.count} mahsulot</span>
                </div>
                <div className="category-arrow">→</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">⭐ Tavsiya Etilgan Mahsulotlar</h2>
            <p className="section-subtitle">Eng yaxshi sifat va zamonaviy dizayn</p>
          </div>
          <ProductGrid products={featuredProducts} loading={loading} />
          <div className="view-all">
            <Link to="/products" className="btn btn-primary">
              🔍 Barcha Mahsulotlarni Ko'rish
            </Link>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="best-sellers">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">🏆 Eng Ko'p Sotilganlar</h2>
            <p className="section-subtitle">Mijozlarimizning sevimli mahsulotlari</p>
          </div>
          <ProductGrid products={bestSellers} loading={loading} />
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">💎 Nima Uchun Bizni Tanlashadi?</h2>
            <p className="section-subtitle">Bizning afzalliklarimiz</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>🚀 Hozir Boshlang!</h2>
            <p>O'zingizga mos mebelni toping va uyingizni yangilang. 100% mijoz mamnunligi kafolati.</p>
            <div className="cta-actions">
              <Link to="/products" className="btn btn-primary">
                🛒 Hozir Sotib Olish
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                📞 Maslahat Olish
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;