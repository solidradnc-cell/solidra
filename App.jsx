import React, { useState } from "react";

const PHONE = "94718901991";
const wa = (message = "Hello SOLIDRA Team, I would like to know more about your services.") =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

const mainServices = [
  ["Land Inspection and Initial Consultancy Services", "Professional land inspection, preliminary assessments and initial construction consultancy.", "⌖"],
  ["Architectural House Planning with Vastu Principles", "Modern, functional and attractive residential building designs incorporating Vastu principles where requested by clients.", "⌂"],
  ["Commercial Building Planning & Design", "Professional architectural planning and design solutions for commercial buildings and business properties.", "▤"],
  ["Obtaining Plan Approvals from Municipal and Relevant Government Authorities", "Assistance with building plan submissions and approvals from municipal councils and relevant government authorities.", "✓"],
  ["3D Design and Visualization", "Realistic 3D architectural models, exterior renders and interior visualizations to help customers understand their future buildings.", "◇"],
  ["Issuing Vastu Detail Reports", "Preparation of detailed Vastu-related reports and recommendations.", "✧"],
  ["Interior Design and Space Planning", "Modern interior design and efficient space planning solutions for residential and commercial buildings.", "▦"],
  ["Preparation of Construction Cost Estimates for Bank Loan Facilities", "Professional construction cost estimates and documentation for bank loan applications and financing facilities.", "▧"],
  ["House Construction and Renovation Services", "House construction, building improvements, extensions, modifications and renovation solutions.", "⌂"],
  ["All Other Construction Related Works", "Complete construction-related services according to customer requirements and project needs.", "＋"]
];

const drafting = [
  ["Architectural Drawings", "Architectural plans, elevations, sections and detailed construction drawings.", "⌂"],
  ["Structural Drawings", "Structural drafting and coordinated technical drawing services.", "▥"],
  ["Aluminium & Steel Drawings", "Detailed aluminium, glass and steel fabrication drawings.", "▤"],
  ["Electrical & Plumbing Drawings", "Electrical layouts, lighting plans, power layouts, plumbing and drainage drawings.", "ϟ"],
  ["Fire Protection & Detection Drawings", "Fire protection and fire detection system drawings.", "♧"],
  ["HVAC Drawings", "Heating, ventilation and air-conditioning system drawings.", "❄"]
];

const projects = [
  ["Contemporary Residence", "Modern House Designs", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"],
  ["Modern Family Home", "Luxury Residential Buildings", "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85"],
  ["Commercial Architecture", "Commercial Buildings", "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85"],
  ["Minimal Living Space", "Interior Designs", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85"],
  ["Architectural Visualization", "3D Architectural Visualizations", "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85"],
  ["Building Detail Concept", "Technical Drawings", "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85"]
];

const areas = ["Kegalle", "Gampaha", "Ja-Ela", "Kandy", "Mawanella", "Colombo"];

function SectionTitle({ eyebrow, title, desc }) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{desc && <p>{desc}</p>}<i /></div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", location: "", area: "", description: "" });
  const [notice, setNotice] = useState("");
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.service || !form.description.trim()) {
      setNotice("Please complete your name, contact number, required service and project description.");
      return;
    }
    const message = `Hello SOLIDRA Team, I would like to make an inquiry.\n\nCustomer Name: ${form.name}\nContact Number: ${form.phone}\nEmail: ${form.email || "Not provided"}\nRequired Service: ${form.service}\nProject Location: ${form.location || "Not provided"}\nEstimated Building Area: ${form.area || "Not provided"}\nProject Description: ${form.description}`;
    window.open(wa(message), "_blank", "noopener,noreferrer");
    setNotice("Your inquiry has been prepared in WhatsApp. Please press Send there to submit it.");
  };

  const nav = [["Home","home"],["About Us","about"],["Services","services"],["Projects","projects"],["Packages","packages"],["Service Areas","areas"],["Contact","contact"]];
  return <>
    <header className="header">
      <a className="brand" href="#home" aria-label="SOLIDRA home"><img src={`${import.meta.env.BASE_URL}solidra-logo.png`} alt="SOLIDRA Design & Construction Pvt Ltd official logo" /></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? "✕" : "☰"}</button>
      <nav className={menuOpen ? "nav open" : "nav"}>
        {nav.map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Contact Us <span>↗</span></a>
      </nav>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-bg" />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="hero-kicker"><b /> DESIGN · DRAFTING · CONSTRUCTION</span>
          <h1>ENGINEERING YOUR<br/><em>DREAMS</em> INTO A<br/>SOLID AURA.</h1>
          <p>From the first concept to the finishing touch, we help bring your vision to life with thoughtful design and dependable construction solutions.</p>
          <div className="hero-actions">
            <a className="btn gold" href="#services">Explore Our Services <span>↗</span></a>
            <a className="btn outline" href="#projects">View Our Projects</a>
          </div>
          <div className="hero-note"><span>01</span><i /> QUALITY · FAIRNESS · EXCELLENCE</div>
        </div>
        <div className="hero-side">SOLIDRA DESIGN & CONSTRUCTION · SRI LANKA</div>
      </section>

      <section className="intro section-pad">
        <div className="intro-mark">S<span>.</span></div>
        <div><span className="eyebrow">WELCOME TO SOLIDRA</span><h2>Thoughtful design.<br/><em>Solid foundations.</em></h2></div>
        <p>We provide architectural planning, technical drafting, 3D visualization and construction-related solutions for residential and commercial projects. Our approach is built around quality, fairness and a clear understanding of every client's needs.</p>
      </section>

      <section className="about section-pad" id="about">
        <div className="about-image"><img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85" alt="Modern architectural residence" /><div className="image-caption">DESIGNING SPACES THAT INSPIRE</div></div>
        <div className="about-copy">
          <span className="eyebrow">WHO WE ARE</span><h2>Building trust through<br/><em>every detail.</em></h2>
          <p>SOLIDRA DESIGN & CONSTRUCTION (PVT) LTD is a design and construction company providing architectural planning, technical drafting, engineering coordination, cost estimation, construction and renovation services.</p>
          <p>We are committed to professional expertise, honest practices, fair pricing, quality and customer satisfaction—creating solutions with lasting value.</p>
          <a className="text-link" href="#contact">Let's discuss your project <span>↗</span></a>
        </div>
      </section>

      <section className="purpose section-pad">
        <div className="purpose-card"><span className="eyebrow">OUR VISION</span><h3>To become a leading and trusted design and construction company in Sri Lanka and internationally, renowned for quality, fairness and excellence.</h3></div>
        <div className="purpose-card mission"><span className="eyebrow">OUR MISSION</span><h3>To deliver innovative designs and high-quality construction solutions through professional expertise, honest practices and fair pricing, ensuring customer satisfaction and lasting value.</h3></div>
        <div className="values"><span className="eyebrow">OUR CORE VALUES</span><div>{["Quality","Honesty","Fairness","Professionalism","Innovation","Customer Satisfaction","Reliability","Excellence"].map((v,i)=><span key={v}><b>0{i+1}</b>{v}</span>)}</div></div>
      </section>

      <section className="services section-pad" id="services">
        <SectionTitle eyebrow="WHAT WE DO" title="Our Main Services" desc="Complete design and construction support, shaped around your project requirements." />
        <div className="service-grid">{mainServices.map(([name,desc,icon],i)=><article className="service-card" key={name}>
          <div className="service-top"><span className="service-icon">{icon}</span><span className="number">/{String(i+1).padStart(2,"0")}</span></div>
          <h3>{name}</h3><p>{desc}</p><a href={wa(`Hello SOLIDRA Team, I would like to inquire about ${name}.`)} target="_blank" rel="noreferrer" className="card-link">WhatsApp inquiry <span>↗</span></a>
        </article>)}</div>
      </section>

      <section className="drafting section-pad">
        <SectionTitle eyebrow="TECHNICAL EXPERTISE" title="Other Drafting Services" desc="Professional technical drafting support for coordinated building and engineering requirements." />
        <div className="draft-grid">{drafting.map(([name,desc,icon],i)=><article className="draft-card" key={name}><span className="draft-icon">{icon}</span><span className="number">0{i+1}</span><h3>{name}</h3><p>{desc}</p></article>)}</div>
        <div className="draft-banner"><span>✳</span><strong>PROFESSIONAL DRAFTING SERVICES AVAILABLE FOR ALL THE ABOVE DISCIPLINES.</strong></div>
      </section>

      <section className="packages section-pad" id="packages">
        <div className="package-photo" />
        <div className="package-content"><span className="eyebrow">YOUR PROJECT, YOUR REQUIREMENTS</span><h2>Let's find the<br/><em>right solution.</em></h2><p>Looking for the right design or construction package for your project? Contact our team to discuss your requirements and receive detailed package information and pricing.</p><a className="btn gold" href={wa("Hello SOLIDRA Team, I would like to know more about your service packages and pricing. Please share the available package details.")} target="_blank" rel="noreferrer">◉ &nbsp; Get Package Details & Pricing</a><small>Package details and pricing are provided directly to customers.</small></div>
      </section>

      <section className="projects section-pad" id="projects">
        <SectionTitle eyebrow="SELECTED DESIGN INSPIRATION" title="Our Projects" desc="Explore architectural styles and project categories relevant to our services. Sample images are illustrative placeholders, not representations of completed SOLIDRA projects." />
        <div className="project-grid">{projects.map(([name,cat,img],i)=><article className="project-card" key={name}><div className="project-image"><img src={img} alt={`${cat} architectural inspiration`} loading="lazy"/><span>0{i+1}</span></div><div className="project-info"><div><small>{cat}</small><h3>{name}</h3></div><a href={wa(`Hello SOLIDRA Team, I would like to discuss a project related to ${cat}.`)} target="_blank" rel="noreferrer" aria-label={`Ask about ${cat}`}>↗</a></div></article>)}</div>
      </section>

      <section className="why section-pad">
        <div className="why-heading"><span className="eyebrow">THE SOLIDRA APPROACH</span><h2>Why choose<br/><em>SOLIDRA?</em></h2><p>Your project deserves care, clarity and a commitment to doing things well.</p></div>
        <div className="why-list">{["Innovative and creative architectural designs","Professional technical expertise","Quality-focused construction solutions","Honest business practices","Fair and transparent pricing","Customer-focused service","Complete design and construction solutions","Commitment to lasting value"].map((v,i)=><div key={v}><span>0{i+1}</span><b>{v}</b><i>↗</i></div>)}</div>
      </section>

      <section className="areas section-pad" id="areas">
        <SectionTitle eyebrow="WHERE WE WORK" title="Our Service Areas in Sri Lanka" desc="Providing professional design and construction services across our service areas in Sri Lanka." />
        <div className="area-layout"><div className="sri-lanka-art"><div className="island-shape">SRI LANKA</div><span className="map-label">ISLAND-WIDE PROJECT SUPPORT</span></div><div className="area-list">{areas.map((a,i)=><div key={a}><span>0{i+1}</span><b>{a}</b><i>↗</i></div>)}</div></div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-heading"><span className="eyebrow">START A CONVERSATION</span><h2>Have a project<br/>in <em>mind?</em></h2><p>Tell us what you are planning. Our team is ready to hear about your requirements.</p>
          <div className="contact-details"><a href="tel:+94718901991"><span>PHONE</span>071 890 1991</a><a href="https://wa.me/94718901991" target="_blank" rel="noreferrer"><span>WHATSAPP</span>+94 71 890 1991</a><a href="mailto:solidra.dnc@gmail.com"><span>EMAIL</span>solidra.dnc@gmail.com</a><div><span>MAIN LOCATION</span>Kegalle, Sri Lanka</div></div>
        </div>
        <form className="inquiry-form" onSubmit={submit}><h3>Send an Inquiry</h3><p>Complete the details below to continue through WhatsApp.</p>
          <div className="form-row"><label>Customer Name *<input name="name" value={form.name} onChange={update} placeholder="Your name" required /></label><label>Contact Number *<input name="phone" value={form.phone} onChange={update} placeholder="Your phone number" required /></label></div>
          <label>Email Address<input type="email" name="email" value={form.email} onChange={update} placeholder="name@example.com" /></label>
          <label>Required Service *<select name="service" value={form.service} onChange={update} required><option value="">Select a service</option>{[...mainServices.map(s=>s[0]),...drafting.map(s=>s[0])].map(s=><option key={s}>{s}</option>)}</select></label>
          <div className="form-row"><label>Project Location<input name="location" value={form.location} onChange={update} placeholder="Town / district" /></label><label>Estimated Building Area (Optional)<input name="area" value={form.area} onChange={update} placeholder="e.g. 1,800 sq. ft." /></label></div>
          <label>Project Description *<textarea name="description" value={form.description} onChange={update} placeholder="Tell us about your project..." rows="4" required /></label>
          <button className="btn gold submit" type="submit">Submit Inquiry via WhatsApp <span>↗</span></button>
          {notice && <p className="form-notice" role="status">{notice}</p>}
        </form>
      </section>
    </main>

    <footer className="footer"><div className="footer-main"><div className="footer-brand"><img src={`${import.meta.env.BASE_URL}solidra-logo.png`} alt="SOLIDRA official logo"/><p>Engineering your dreams into a solid aura. Design, drafting and construction solutions with quality, fairness and excellence.</p></div><div><h4>EXPLORE</h4>{nav.map(([label,id])=><a key={id} href={`#${id}`}>{label}</a>)}</div><div><h4>OUR SERVICES</h4>{["Architectural Design","3D Visualization","Technical Drafting","Construction & Renovation"].map(x=><a key={x} href="#services">{x}</a>)}</div><div><h4>GET IN TOUCH</h4><a href="tel:+94718901991">071 890 1991</a><a href="mailto:solidra.dnc@gmail.com">solidra.dnc@gmail.com</a><a href="https://wa.me/94718901991" target="_blank" rel="noreferrer">WhatsApp Us ↗</a><span>Kegalle, Sri Lanka</span><a href="#" onClick={e=>e.preventDefault()}>Facebook page link to be added</a></div></div><div className="footer-bottom"><span>© SOLIDRA DESIGN & CONSTRUCTION (PVT) LTD. All Rights Reserved.</span><b>QUALITY <i>·</i> FAIRNESS <i>·</i> EXCELLENCE</b></div></footer>
    <a className="floating-wa" href={wa()} target="_blank" rel="noreferrer" aria-label="Chat with SOLIDRA on WhatsApp">◉</a>
  </>;
}

export default App;
