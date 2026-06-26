import { useState, useEffect } from 'react';
import BookAppointmentButton from './BookAppointmentButton';
import { useAppointment } from '../context/AppointmentContext';
import './HeroSlider.css';

const slides = [
  {
    class: 'item-first',
    title: "Let's make your Child's life happier",
    heading: 'Healthy Living',
    btnText: 'Meet Our Therapists',
    targetId: 'team',
    bgUrl: '/images/slider1.jpg'
  },
  {
    class: 'item-second',
    title: 'Best Therapists across the world',
    heading: 'New Lifestyle',
    btnText: 'More About Us',
    targetId: 'about',
    bgUrl: '/images/slider2.jpg'
  },
  {
    class: 'item-third',
    title: 'Happiness begins with good health',
    heading: 'Your Wellness Perks',
    btnText: 'Our Services',
    targetId: 'services',
    bgUrl: '/images/slider3.jpg'
  }
];

function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const { openAppointment } = useAppointment();

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = id => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="slider hero-slider" style={{ position: 'relative', overflow: 'hidden', height: '650px' }}>
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`item ${slide.class}`}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `url(${slide.bgUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: activeSlide === idx ? 1 : 0,
            transition: 'opacity 1s ease-in-out',
            zIndex: activeSlide === idx ? 2 : 1,
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <div className="hero-overlay" />
          <div className="container hero-container">
            <div className="hero-caption">
                <div
                  className="hero-caption-inner"
                  style={{
                    transform: activeSlide === idx ? 'translateY(0)' : 'translateY(30px)',
                    transition: 'transform 1s ease-in-out'
                  }}
                >
                  {activeSlide === idx && (
                    <div className="hero-text-animate" key={idx}>
                      <h3 className="hero-subtitle-text">{slide.title}</h3>
                      <h1 className="hero-heading-text">{slide.heading}</h1>
                    </div>
                  )}
                  <div className="hero-buttons">
                    <a
                      href={`#${slide.targetId}`}
                      onClick={e => {
                        e.preventDefault();
                        scrollToSection(slide.targetId);
                      }}
                      className="section-btn btn btn-default smoothScroll hero-secondary-btn"
                    >
                      {slide.btnText}
                    </a>
                    <BookAppointmentButton onClick={openAppointment} size="hero" />
                  </div>
                </div>
            </div>
          </div>
        </div>
      ))}

      <div className="slider-dots">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveSlide(idx)}
            className={`slider-dot ${activeSlide === idx ? 'active' : ''}`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default HeroSlider;
