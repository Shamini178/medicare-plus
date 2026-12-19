import '../../styles/homepage.css';

const Icon = ({ name }) => {
  const paths = {
    consultation: <><path d="M4 5h16v12H8l-4 4V5Z"/><path d="M8 9h8M8 13h5"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="m9 15 2 2 4-5"/></>,
    records: <><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></>,
    support: <><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2" y="12" width="4" height="7" rx="2"/><rect x="18" y="12" width="4" height="7" rx="2"/><path d="M18 19c-1 2-3 3-6 3"/></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
};

const services = [
  { name: 'Online Consultation', icon: 'consultation', text: 'Connect securely with qualified doctors from the comfort of your home.' },
  { name: 'Appointment Booking', icon: 'calendar', text: 'Find the right specialist and schedule a visit in just a few clicks.' },
  { name: 'Medical Records', icon: 'records', text: 'Access your health history, reports and prescriptions in one secure place.' },
  { name: 'Doctor Support', icon: 'support', text: 'Get timely professional guidance and ongoing support for every concern.' },
];

const doctors = [
  { name: 'Dr. Sarah Mitchell', specialty: 'Cardiology', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=85' },
  { name: 'Dr. James Wilson', specialty: 'Neurology', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=700&q=85' },
  { name: 'Dr. Emily Carter', specialty: 'Pediatrics', image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=700&q=85' },
];

export default function Homepage() {
  return (
    <>
      <section className="hero" id="home">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker"><span /> Trusted healthcare for everyone</div>
            <h1>Your Health, Our <em>Priority.</em></h1>
            <p>Experience compassionate, personalized care with trusted specialists, easy appointments and seamless access to your health records.</p>
            <div className="hero-actions" id="appointment">
              <a className="button" href="#doctors">Book Appointment <span>→</span></a>
              <a className="text-link" href="#services">Explore services <span>↓</span></a>
            </div>
            <div className="hero-trust">
              <div className="avatar-stack">{doctors.map((doctor) => <img key={doctor.name} src={doctor.image} alt="" />)}</div>
              <div><strong>4.9 <span>★★★★★</span></strong><small>from 2,000+ patients</small></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrap"><img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=90" alt="Doctor consulting with a patient" /></div>
            <div className="floating-card floating-card-top"><span className="status-icon">✓</span><div><strong>Qualified Doctors</strong><small>50+ medical experts</small></div></div>
            <div className="floating-card floating-card-bottom"><span className="status-icon heart">♥</span><div><strong>24/7 Care</strong><small>Always here for you</small></div></div>
          </div>
        </div>
      </section>

      <section className="stats"><div className="container stats-grid"><div><strong>25+</strong><span>Years of care</span></div><div><strong>50k+</strong><span>Happy patients</span></div><div><strong>80+</strong><span>Expert doctors</span></div><div><strong>15+</strong><span>Medical specialties</span></div></div></section>

      <section className="section" id="services">
        <div className="container">
          <div className="section-heading"><p className="section-kicker">How we care for you</p><h2>Healthcare made simple</h2><p>Modern services that put you in control of your health journey.</p></div>
          <div className="service-grid">{services.map((service) => <article className="service-card" key={service.name}><div className="icon-box"><Icon name={service.icon} /></div><h3>{service.name}</h3><p>{service.text}</p><a href="#appointment" aria-label={`Learn more about ${service.name}`}>Learn more <span>→</span></a></article>)}</div>
        </div>
      </section>

      <section className="section doctors-section" id="doctors">
        <div className="container">
          <div className="section-heading heading-row"><div><p className="section-kicker">Our specialists</p><h2>Meet our featured doctors</h2></div><a className="text-link" href="#doctors">View all doctors <span>→</span></a></div>
          <div className="doctor-grid">{doctors.map((doctor) => <article className="doctor-card" key={doctor.name}><div className="doctor-image"><img src={doctor.image} alt={doctor.name} /></div><div className="doctor-info"><h3>{doctor.name}</h3><p>{doctor.specialty}</p><a href="#appointment">Book appointment <span>→</span></a></div></article>)}</div>
        </div>
      </section>

      <section className="section why-section" id="about">
        <div className="container why-grid">
          <div className="why-image"><img src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85" alt="Medical team at work" /><div className="experience-badge"><strong>25+</strong><span>Years of excellence</span></div></div>
          <div className="why-copy"><p className="section-kicker">Why choose us</p><h2>Care you can trust,<br />experience you deserve</h2><p>We combine clinical excellence with genuine compassion, giving every patient clear guidance and connected care.</p><ul><li><span>✓</span><div><strong>Experienced specialists</strong><small>Highly qualified teams across leading specialties.</small></div></li><li><span>✓</span><div><strong>Patient-first approach</strong><small>Care plans tailored to your needs and preferences.</small></div></li><li><span>✓</span><div><strong>Advanced technology</strong><small>Modern diagnostics and secure digital health records.</small></div></li></ul></div>
        </div>
      </section>

      <section className="section testimonials">
        <div className="container">
          <div className="section-heading"><p className="section-kicker">Patient stories</p><h2>What our patients say</h2></div>
          <div className="testimonial-grid"><article className="testimonial-card"><div className="quote">“</div><p>From booking to follow-up, everything felt effortless. Dr. Mitchell listened carefully and explained every option clearly.</p><div className="patient"><span>AM</span><div><strong>Anna Martin</strong><small>Cardiology patient</small></div></div></article><article className="testimonial-card"><div className="quote">“</div><p>The care team was compassionate, responsive and incredibly professional. I felt supported throughout my entire treatment.</p><div className="patient"><span>RB</span><div><strong>Robert Brown</strong><small>Neurology patient</small></div></div></article></div>
        </div>
      </section>

      <section className="cta-section" id="register"><div className="container cta"><div><p>Ready to prioritize your health?</p><h2>Let our care team take care of you.</h2></div><a className="button button-light" href="#appointment">Book an appointment <span>→</span></a></div></section>
    </>
  );
}
