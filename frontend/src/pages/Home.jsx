import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSlider from '../components/HeroSlider';
import Footer from '../components/Footer';
import ScrollReveal from '../components/react-bits/ScrollReveal';
import CurvedLoop from '../components/react-bits/CurvedLoop';
import ScrollStack, { ScrollStackItem } from '../components/react-bits/ScrollStack';
import BookAppointmentButton from '../components/BookAppointmentButton';
import { useAppointment } from '../context/AppointmentContext';

const treatments = [
  {
    title: 'Behavioural Therapy & CBT',
    description:
      'Evidence-based approaches to help children manage emotions, develop positive behaviors, and build lasting coping strategies for everyday challenges.',
    icon: '🧠'
  },
  {
    title: 'Speech & Language Therapy',
    description:
      'Personalized programs to improve communication skills, pronunciation, language comprehension, and social interaction for confident expression.',
    icon: '💬'
  },
  {
    title: 'Play Therapy',
    description:
      'Child-centered therapeutic play that helps young ones express feelings, process experiences, and develop emotional resilience in a safe space.',
    icon: '🎨'
  },
  {
    title: 'Art Therapy',
    description:
      'Creative expression as a healing tool — helping children communicate beyond words, reduce anxiety, and explore their inner world through art.',
    icon: '🖌️'
  },
  {
    title: 'Family Therapy',
    description:
      'Collaborative sessions that strengthen family bonds, improve communication patterns, and create supportive home environments for growth.',
    icon: '👨‍👩‍👧'
  },
  {
    title: 'Physical & Motor Therapy',
    description:
      'Fun, engaging activities designed to build motor skills, coordination, strength, and physical confidence through interactive exercises.',
    icon: '🏃'
  }
];

function Home() {
  const [loading, setLoading] = useState(true);
  const { openAppointment } = useAppointment();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading && (
        <section className="preloader" style={{ display: 'block', opacity: 1, transition: 'all 0.5s ease' }}>
          <div className="spinner">
            <span className="spinner-rotate"></span>
          </div>
        </section>
      )}

      <Navbar />
      <HeroSlider />

      {/* Curved marquee banner */}
      <section className="curved-banner-section">
        <CurvedLoop
          marqueeText="Compassionate Care ✦ Expert Therapists ✦ Happy Healthy Children ✦"
          speed={2.5}
          curveAmount={100}
          direction="left"
          interactive={true}
          className="curved-loop-teal"
        />
      </section>

      {/* ABOUT */}
      <section id="about" className="premium-section">
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-sm-6">
              <div className="about-info">
                <ScrollReveal
                  baseOpacity={0}
                  enableBlur={true}
                  baseRotation={4}
                  blurStrength={8}
                  containerClassName="scroll-reveal-teal"
                  textClassName="about-scroll-title"
                >
                  Welcome to Child Care Co. — where every child's potential shines bright.
                </ScrollReveal>

                <ScrollReveal
                  baseOpacity={0.05}
                  enableBlur={true}
                  baseRotation={2}
                  blurStrength={6}
                  containerClassName="scroll-reveal-teal"
                  textClassName="about-scroll-body"
                >
                  We provide comprehensive behavioral therapy, speech therapy, play therapy, and cognitive behavioural therapy tailored to each child's unique needs.
                </ScrollReveal>

                <figure className="profile therapist-profile-card">
                  <img src="/images/prof.png" alt="Dr. Divya Shetty" className="therapist-avatar" />
                  <figcaption>
                    <h3>Dr. Divya Shetty</h3>
                    <p>Principal Therapist</p>
                  </figcaption>
                </figure>

                <div className="about-cta">
                  <BookAppointmentButton onClick={openAppointment} />
                </div>
              </div>
            </div>
            <div className="col-md-6 col-sm-6">
              <img src="/images/about-bg.jpg" className="img-responsive about-image" alt="About Child Care Co." />
            </div>
          </div>
        </div>
      </section>

      {/* TREATMENTS - ScrollStack showcase */}
      <section id="treatments" className="treatments-section">
        <div className="container">
          <ScrollReveal
            baseOpacity={0}
            enableBlur={true}
            baseRotation={3}
            blurStrength={6}
            containerClassName="scroll-reveal-teal treatments-heading"
            textClassName="treatments-title"
          >
            All Types of Treatments We Offer
          </ScrollReveal>
          <p className="treatments-subtitle">Scroll to explore our comprehensive therapy programs</p>
        </div>

        <ScrollStack useWindowScroll={true} itemDistance={80} baseScale={0.88} blurAmount={2}>
          {treatments.map((treatment, idx) => (
            <ScrollStackItem key={idx} itemClassName={`treatment-card treatment-card--${idx % 3}`}>
              <div className="treatment-card-inner">
                <div className="treatment-card-accent" aria-hidden="true" />
                <div className="treatment-card-badge">
                  <span className="treatment-icon">{treatment.icon}</span>
                </div>
                <div className="treatment-card-body">
                  <span className="treatment-card-index">{String(idx + 1).padStart(2, '0')}</span>
                  <h3>{treatment.title}</h3>
                  <p>{treatment.description}</p>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </section>

      {/* TEAM */}
      <section id="team" className="premium-section premium-section--alt">
        <div className="container">
          <ScrollReveal
            baseOpacity={0}
            enableBlur={true}
            blurStrength={6}
            containerClassName="scroll-reveal-teal section-heading"
          >
            Meet Our Expert Therapists
          </ScrollReveal>

          <div className="row" style={{ marginTop: '40px' }}>
            <div className="col-md-4 col-sm-6">
              <div className="team-thumb">
                <img src="/images/team-image1.jpg" className="img-responsive" alt="Murali Sharma" />
                <div className="team-info">
                  <h3>Murali Sharma</h3>
                  <p>General Therapist</p>
                  <div className="team-contact-info">
                    <p><i className="fa fa-phone" /> 939-817-4850</p>
                    <p><i className="fa fa-envelope-o" /> <a href="mailto:muralisharma111@gmail.com">muralisharma111@gmail.com</a></p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4 col-sm-6">
              <div className="team-thumb">
                <img src="/images/team-image2.jpg" className="img-responsive" alt="Karun Sagar" />
                <div className="team-info">
                  <h3>Karun Sagar</h3>
                  <p>Behavioural Therapist</p>
                  <div className="team-contact-info">
                    <p><i className="fa fa-phone" /> 873-276-1468</p>
                    <p><i className="fa fa-envelope-o" /> <a href="mailto:karunsagar@gmail.com">karunsagar@gmail.com</a></p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4 col-sm-6">
              <div className="team-thumb">
                <img src="/images/team-image3.jpg" className="img-responsive" alt="Laxmi Prasanthi" />
                <div className="team-info">
                  <h3>Laxmi Prasanthi</h3>
                  <p>Play Therapist</p>
                  <div className="team-contact-info">
                    <p><i className="fa fa-phone" /> 764-763-6789</p>
                    <p><i className="fa fa-envelope-o" /> <a href="mailto:laxmiprasu3@gmail.com">laxmiprasu3@gmail.com</a></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="premium-section">
        <div className="container">
          <ScrollReveal
            baseOpacity={0}
            enableBlur={true}
            blurStrength={6}
            containerClassName="scroll-reveal-teal section-heading"
          >
            Our Core Services
          </ScrollReveal>

          <div className="row" style={{ marginTop: '40px' }}>
            <div className="col-md-4 col-sm-6">
              <div className="news-thumb service-card service-card--premium">
                <div className="service-card-image-wrap">
                  <img src="/images/news-image1.jpg" className="img-responsive" alt="Behavioral Therapy" />
                  <span className="service-card-tag">Therapy</span>
                </div>
                <div className="news-info">
                  <h3>Behavioural Therapy, CBT</h3>
                  <p>Behavioral therapy helps children develop positive behaviors, manage emotions, improve social skills, and build confidence.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 col-sm-6">
              <div className="news-thumb service-card service-card--premium">
                <div className="service-card-image-wrap">
                  <img src="/images/news-image2.jpg" className="img-responsive" alt="Speech Therapy" />
                  <span className="service-card-tag">Speech</span>
                </div>
                <div className="news-info">
                  <h3>Speech & Language Therapy</h3>
                  <p>Speech and language therapy helps children improve communication, pronunciation, and social interaction.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 col-sm-6">
              <div className="news-thumb service-card service-card--premium">
                <div className="service-card-image-wrap">
                  <img src="/images/news-image3.jpg" className="img-responsive" alt="Play Therapy" />
                  <span className="service-card-tag">Play</span>
                </div>
                <div className="news-info">
                  <h3>Play & Physical Therapy</h3>
                  <p>Play and physical therapy help children develop motor skills, coordination, strength, and confidence through fun activities.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment CTA */}
      <section id="appointment" className="appointment-cta-section">
        <div className="container">
          <div className="appointment-cta-inner">
            <div className="appointment-cta-content">
              <ScrollReveal
                baseOpacity={0}
                enableBlur={true}
                blurStrength={8}
                containerClassName="scroll-reveal-hero"
                textClassName="appointment-cta-title"
              >
                Ready to Start Your Child's Wellness Journey?
              </ScrollReveal>
              <p className="appointment-cta-subtitle">
                Book a step-by-step appointment in minutes. Our team is here to help.
              </p>
              <BookAppointmentButton onClick={openAppointment} size="hero" />
            </div>
            <div className="appointment-cta-image">
              <img src="/images/appointment-image.jpg" alt="Book an appointment" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;
