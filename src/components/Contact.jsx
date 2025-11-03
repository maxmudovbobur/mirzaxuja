import React, { useState } from 'react';
import '../styles/Contact.css';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Xatoni tozalash
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "Ism maydoni to'ldirilishi shart";
    } else if (formData.firstName.length < 2) {
      newErrors.firstName = "Ism kamida 2 ta harfdan iborat bo'lishi kerak";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Familya maydoni to'ldirilishi shart";
    } else if (formData.lastName.length < 2) {
      newErrors.lastName = "Familya kamida 2 ta harfdan iborat bo'lishi kerak";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email maydoni to'ldirilishi shart";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = "Noto'g'ri email formati";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Telefon raqam maydoni to'ldirilishi shart";
    } else if (!/^\+?[0-9\s\-\(\)]{7,}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = "Noto'g'ri telefon raqam formati";
    }

    if (!formData.subject) {
      newErrors.subject = "Mavzu tanlanishi shart";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Xabar maydoni to'ldirilishi shart";
    } else if (formData.message.length < 10) {
      newErrors.message = "Xabar kamida 10 ta belgidan iborat bo'lishi kerak";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      // Backendsiz - faqat local storage ga saqlaymiz
      const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
      const newSubmission = {
        ...formData,
        id: Date.now(),
        timestamp: new Date().toISOString(),
        status: 'new'
      };
      
      submissions.push(newSubmission);
      localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
      
      console.log('✅ Contact form saqlandi:', newSubmission);
      
      // Success ko'rsatish
      setIsSubmitted(true);
      
      // Formani tozalash
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setErrors({});
      
      // 5 soniyadan keyin success xabarini yo'qotish
      setTimeout(() => setIsSubmitted(false), 5000);
      
      // Foydalanuvchiga notification (agar browser qo'llab-quvvatlasa)
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('MebelStore', {
          body: 'Xabaringiz qabul qilindi! Tez orada aloqaga chiqamiz.',
          icon: '/favicon.ico'
        });
      }
    } else {
      setErrors(newErrors);
    }
  };

  const contactInfo = [
    {
      icon: '📞',
      title: 'Telefon raqamlar',
      details: ['+998 90 123 45 67', '+998 91 234 56 78'],
      description: 'Dushanbadan Jumagacha 9:00 - 18:00',
      action: 'tel:+998901234567'
    },
    {
      icon: '📧',
      title: 'Email manzillar',
      details: ['info@mebelstore.uz', 'support@mebelstore.uz'],
      description: '24 soat ichida javob beramiz',
      action: 'mailto:info@mebelstore.uz'
    },
    {
      icon: '📍',
      title: 'Ofis manzil',
      details: ['Toshkent shahar, Yunusobod tumani,', 'Buyuk Ipak Yo\'li ko\'chasi, 45-uy'],
      description: 'Dushanbadan Jumagacha 9:00 - 18:00',
      action: 'https://maps.google.com/?q=Toshkent+Yunusobod+Buyuk+Ipak+Yoli+45'
    },
    {
      icon: '🕒',
      title: 'Ish vaqtlari',
      details: ['Dushanba - Juma: 9:00 - 18:00', 'Shanba: 10:00 - 16:00', 'Yakshanba: Dam olish kuni'],
      description: 'Qayta aloqa qilish vaqti',
      action: null
    }
  ];

  const faqItems = [
    {
      question: 'Yetkazib berish qancha vaqt oladi?',
      answer: 'Toshkent shahri ichida 1-2 ish kuni, viloyatlarga 3-5 ish kuni ichida yetkazib beramiz.'
    },
    {
      question: 'Mahsulotlarni qaytarish imkoniyati bormi?',
      answer: 'Ha, mahsulotni olgan kunningizdan boshlab 30 kun ichida qaytarishingiz mumkin.'
    },
    {
      question: 'Kafolat muddati qancha?',
      answer: 'Barcha mebellarimiz 24 oy kafolat bilan beriladi.'
    },
    {
      question: 'Oʻzgartirish buyurtma berish mumkinmi?',
      answer: 'Ha, maxsus oʻlcham va rangdagi mebellarni buyurtma qilishingiz mumkin.'
    },
    {
      question: 'Toʻlov usullari qanday?',
      answer: 'Naqd pul, bank kartasi, click, payme va boʻlib-boʻlib toʻlov qilish imkoniyati mavjud.'
    },
    {
      question: 'Mebellarni yigʻib berasizlarmi?',
      answer: 'Ha, barcha mebellarni bepul yigʻib beramiz va kerak boʻlsa uyingizga oʻrnatamiz.'
    }
  ];

  const handleContactAction = (action) => {
    if (action) {
      if (action.startsWith('http') || action.startsWith('mailto') || action.startsWith('tel')) {
        window.open(action, '_blank');
      }
    }
  };

  // Notification permission so'rash
  React.useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  return (
    <div className="contact-page">
      <div className="container">
        {/* Hero Section */}
        <section className="contact-hero">
          <div className="hero-content">
            <h1>📞 Biz bilan bog'laning</h1>
            <p>Har qanday savol yoki taklifingiz bo'lsa, bizga murojaat qiling. Sizga yordam berishdan mamnunmiz!</p>
            <div className="hero-stats">
              <div className="stat">
                <strong>24/7</strong>
                <span>Qo'llab-quvvatlash</span>
              </div>
              <div className="stat">
                <strong>30 min</strong>
                <span>Tez javob</span>
              </div>
              <div className="stat">
                <strong>100%</strong>
                <span>Mijoz mamnunligi</span>
              </div>
            </div>
          </div>
        </section>

        <div className="contact-layout">
          {/* Contact Form Section */}
          <div className="contact-form-section">
            <div className="form-header">
              <h2>✉️ Xabar qoldiring</h2>
              <p>Quyidagi formani to'ldiring va biz siz bilan tez orada bog'lanamiz</p>
            </div>

            {isSubmitted && (
              <div className="success-message">
                <div className="success-content">
                  <span className="success-icon">✅</span>
                  <div>
                    <strong>Xabaringiz muvaffaqiyatli yuborildi!</strong>
                    <p>Tez orada siz bilan bog'lanamiz. Rahmat!</p>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">Ism *</label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={errors.firstName ? 'error' : ''}
                    placeholder="Ismingizni kiriting"
                  />
                  {errors.firstName && <span className="error-message">{errors.firstName.message}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Familya *</label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={errors.lastName ? 'error' : ''}
                    placeholder="Familyangizni kiriting"
                  />
                  {errors.lastName && <span className="error-message">{errors.lastName.message}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email manzil *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? 'error' : ''}
                    placeholder="email@example.com"
                  />
                  {errors.email && <span className="error-message">{errors.email.message}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Telefon raqam *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className={errors.phone ? 'error' : ''}
                    placeholder="+998 90 123 45 67"
                  />
                  {errors.phone && <span className="error-message">{errors.phone.message}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Mavzu *</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={errors.subject ? 'error' : ''}
                >
                  <option value="">Mavzuni tanlang</option>
                  <option value="general">Umumiy savol</option>
                  <option value="product">Mahsulot haqida</option>
                  <option value="delivery">Yetkazib berish</option>
                  <option value="warranty">Kafolat</option>
                  <option value="complaint">Shikoyat</option>
                  <option value="suggestion">Taklif</option>
                  <option value="partnership">Hamkorlik</option>
                  <option value="wholesale">Optova savdo</option>
                </select>
                {errors.subject && <span className="error-message">{errors.subject.message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="message">Xabar *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  className={errors.message ? 'error' : ''}
                  placeholder="Xabaringizni batafsil yozing..."
                ></textarea>
                <div className="char-count">
                  {formData.message.length}/1000
                </div>
                {errors.message && <span className="error-message">{errors.message.message}</span>}
              </div>

              <button type="submit" className="btn btn-primary submit-btn">
                📤 Xabarni yuborish
              </button>
            </form>
          </div>

          {/* Contact Info Section */}
          <div className="contact-info-section">
            <div className="info-card">
              <h3>📋 Aloqa ma'lumotlari</h3>
              <p>Quyidagi usullar orqali biz bilan bog'lanishingiz mumkin</p>

              <div className="contact-methods">
                {contactInfo.map((item, index) => (
                  <div 
                    key={index} 
                    className={`contact-method ${item.action ? 'clickable' : ''}`}
                    onClick={() => handleContactAction(item.action)}
                  >
                    <div className="method-icon">{item.icon}</div>
                    <div className="method-content">
                      <h4>{item.title}</h4>
                      {item.details.map((detail, idx) => (
                        <p key={idx} className="method-detail">{detail}</p>
                      ))}
                      <p className="method-description">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ Section */}
            <div className="faq-card">
              <h3>❓ Tez-tez so'raladigan savollar</h3>
              <div className="faq-list">
                {faqItems.map((item, index) => (
                  <div key={index} className="faq-item">
                    <h4>{item.question}</h4>
                    <p>{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="social-card">
              <h3>🌐 Ijtimoiy tarmoqlar</h3>
              <p>Bizni ijtimoiy tarmoqlarda kuzatib boring</p>
              <div className="social-links">
                <a href="https://t.me/mebelstore" className="social-link telegram" target="_blank" rel="noopener noreferrer">
                  <span className="social-icon">📱</span>
                  <span>Telegram</span>
                </a>
                <a href="https://instagram.com/mebelstore" className="social-link instagram" target="_blank" rel="noopener noreferrer">
                  <span className="social-icon">📸</span>
                  <span>Instagram</span>
                </a>
                <a href="https://facebook.com/mebelstore" className="social-link facebook" target="_blank" rel="noopener noreferrer">
                  <span className="social-icon">👥</span>
                  <span>Facebook</span>
                </a>
                <a href="https://youtube.com/mebelstore" className="social-link youtube" target="_blank" rel="noopener noreferrer">
                  <span className="social-icon">🎥</span>
                  <span>YouTube</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <section className="map-section">
          <h2>🗺️ Bizning manzil</h2>
          <div className="map-placeholder">
            <div className="map-content">
              <div className="map-info">
                <h4>📍 MebelStore ofisi</h4>
                <p>🏢 Toshkent shahar, Yunusobod tumani</p>
                <p>📍 Buyuk Ipak Yo'li ko'chasi, 45-uy</p>
                <p>🕒 Ish vaqti: 9:00 - 18:00</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => window.open('https://maps.google.com/?q=Toshkent+Yunusobod+Buyuk+Ipak+Yoli+45', '_blank')}
                >
                  📍 Yo'nalish ko'rsatish
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;