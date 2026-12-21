import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ICEIR_HEADER,
  ICEIR_SLIDES,
  ICEIR_ABOUT,
  ICEIR_FOOTER,
} from "./iceirData";
import { ICEIR_SUBPAGES } from "./iceirSubpages";
import { ICEIR_BLOGS } from "./iceirBlogsData";
import IceirTimesSection from "./IceirTimesSection";

const ICEIR_CSS_FILES = [
  "/iceir/css/bootstrap.min.css",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css",
  "/iceir/css/default.css",
  "/iceir/css/style.css",
  "/iceir/css/responsive.css",
];

export default function IceirPage({ subpage = null }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { slug } = useParams();
  const activeBlog = slug ? ICEIR_BLOGS.find((b) => b.slug === slug) : null;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);

  // Inject exact ICEIR CSS files on mount and remove on unmount
  useEffect(() => {
    document.title =
      "Integral Centre of Excellence for Interdisciplinary Research at Integral University Lucknow";

    const links = ICEIR_CSS_FILES.map((href) => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      link.dataset.iceirCss = "true";
      document.head.appendChild(link);
      return link;
    });

    return () => {
      links.forEach((link) => {
        if (link.parentNode) link.parentNode.removeChild(link);
      });
    };
  }, []);

  // Scroll to top on subpage change
  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [location.pathname, subpage]);

  // Auto-advance slider
  useEffect(() => {
    if (subpage) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % ICEIR_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [subpage]);

  // Sticky header & back-to-top
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsSticky(scrollY > 120);
      setShowBackToTop(scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeSlide = ICEIR_SLIDES[currentSlide];
  const subpageContent = subpage ? ICEIR_SUBPAGES[subpage] : null;

  return (
    <div className="iceir-root" data-lenis-prevent>
      <style>{`
        html, body { overflow-y: auto !important; height: auto !important; }
        .leads { text-align: justify; }
        .about-image img { height: 450px; object-fit: cover; }
        .single-slider.slider-2 { min-height: calc(100vh - 115px); display: flex; align-items: center; }
        .header-contact ul li { display: inline-flex; align-items: center; gap: 8px; }
        .navigation.sticky { position: fixed; top: 0; left: 0; width: 100%; z-index: 999; background: #fff; box-shadow: 0 4px 18px rgba(0,0,0,0.08); }
        @media (min-width: 992px) {
          .navigation-2 .navbar-expand-lg .navbar-collapse {
            display: flex !important;
            flex-basis: auto !important;
            visibility: visible !important;
          }
        }
        .navigation-2 .navbar-collapse.show {
          display: block !important;
          visibility: visible !important;
        }
        @keyframes iceirSlideIn {
          0% {
            opacity: 0;
            transform: translateX(36px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
      `}</style>

      {/*====== HEADER PART START ======*/}
      <header id="header-part">
        <div className="header-top d-none d-md-block">
          <div className="container-fluid">
            <div className="row align-items-center">
              <div className="col-lg-8">
                <div className="header-contact text-lg-left text-center">
                  <ul>
                    <li>
                      <img src={ICEIR_HEADER.emailIcon} alt="icon" />
                      <span>{ICEIR_HEADER.emails} </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="header-social text-lg-right text-center">
                  <ul>
                    {ICEIR_HEADER.socials.map((soc) => (
                      <li key={soc.name}>
                        <a href={soc.href} aria-label={soc.name}>
                          <i className={`fa ${soc.icon}`} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`navigation navigation-2 ${isSticky ? "sticky" : ""}`}>
          <div className="container-fluid">
            <div className="row no-gutters">
              <div className="col-lg-12 col-md-12 col-sm-12 col-12">
                <nav className="navbar navbar-expand-lg">
                  <Link className="navbar-brand logos" to="/iceir">
                    <img src={ICEIR_HEADER.logo} alt="Logo" />
                  </Link>
                  <button
                    className="navbar-toggler"
                    type="button"
                    onClick={() => setMobileMenuOpen((prev) => !prev)}
                    aria-controls="navbarSupportedContent"
                    aria-expanded={mobileMenuOpen}
                    aria-label="Toggle navigation"
                  >
                    <span className="icon-bar" />
                    <span className="icon-bar" />
                    <span className="icon-bar" />
                  </button>

                  <div
                    className={`collapse navbar-collapse sub-menu-bar ${
                      mobileMenuOpen ? "show" : ""
                    }`}
                    id="navbarSupportedContent"
                  >
                    <ul className="navbar-nav ml-auto">
                      {ICEIR_HEADER.navItems.map((item) => {
                        const isActive =
                          item.href &&
                          location.pathname.toLowerCase() ===
                            item.href.toLowerCase();
                        return (
                          <li key={item.label} className="nav-item">
                            {item.href ? (
                              <Link
                                className={
                                  isActive || (!subpage && item.active)
                                    ? "active"
                                    : ""
                                }
                                to={item.href}
                              >
                                {item.label}
                              </Link>
                            ) : (
                              <a>{item.label}</a>
                            )}

                            {item.subMenu && item.subMenu.length > 0 && (
                              <ul className="sub-menu">
                                {item.subMenu.map((sub) => (
                                  <li key={sub.label}>
                                    {sub.external ? (
                                      <a
                                        href={sub.href}
                                        target={sub.target || "_self"}
                                        rel={
                                          sub.target === "_blank"
                                            ? "noopener noreferrer"
                                            : undefined
                                        }
                                      >
                                        {sub.label}
                                      </a>
                                    ) : (
                                      <Link to={sub.href}>{sub.label}</Link>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/*====== HEADER PART ENDS ======*/}

      {/*====== MAIN CONTENT ======*/}
      {activeBlog ? (
        <div style={{ backgroundColor: "#f8fafc", paddingBottom: "64px" }}>
          {/* Top Navy Banner */}
          <div
            style={{
              backgroundColor: "#07294d",
              borderBottom: "4px solid #ffc600",
              padding: "36px 24px",
              textAlign: "center",
            }}
          >
            <div className="container" style={{ maxWidth: "1180px", margin: "0 auto" }}>
              <div
                style={{
                  textAlign: "left",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#ffc600",
                  letterSpacing: "1.5px",
                  marginBottom: "10px",
                }}
              >
                ICEIR EVENTS
              </div>
              <h1
                style={{
                  fontFamily: "Georgia, serif",
                  fontSize: "clamp(1.5rem, 2.6vw, 2.2rem)",
                  fontWeight: 700,
                  color: "#ffc600",
                  lineHeight: 1.3,
                  margin: "0 auto 10px",
                  maxWidth: "900px",
                }}
              >
                {activeBlog.title}
              </h1>
              <p style={{ color: "#e2e8f0", fontSize: "14px", margin: "0 auto", maxWidth: "780px" }}>
                {activeBlog.paragraphs[0] || "Official event report from Integral Centre of Excellence for Interdisciplinary Research."}
              </p>
            </div>
          </div>

          <div className="container" style={{ maxWidth: "1180px", margin: "32px auto 0", padding: "0 20px" }}>
            <div className="row" style={{ rowGap: "28px" }}>
              {/* Left Main Column */}
              <div className="col-lg-8">
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "20px",
                  }}
                >
                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" }}>
                    <span
                      style={{
                        backgroundColor: "#07294d",
                        color: "#ffffff",
                        fontSize: "12px",
                        fontWeight: 700,
                        padding: "6px 14px",
                        borderRadius: "4px",
                      }}
                    >
                      {activeBlog.date}
                    </span>
                    {activeBlog.sdgs.map((sdg) => (
                      <span
                        key={sdg}
                        style={{
                          fontSize: "11px",
                          fontWeight: 700,
                          color: "#ffffff",
                          backgroundColor: "#c5192d",
                          padding: "4px 8px",
                          borderRadius: "4px",
                        }}
                      >
                        {sdg}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/iceir"
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "#07294d",
                      textDecoration: "none",
                      border: "1px solid #cbd5e1",
                      padding: "6px 12px",
                      borderRadius: "4px",
                      background: "#ffffff",
                    }}
                  >
                    ← Back to ICEIR
                  </Link>
                </div>

                <article
                  style={{
                    background: "#ffffff",
                    borderRadius: "8px",
                    boxShadow: "0 8px 24px rgba(7, 41, 77, 0.06)",
                    border: "1px solid #e2e8f0",
                    overflow: "hidden",
                  }}
                >
                  <div style={{ maxHeight: "460px", overflow: "hidden", background: "#f1f5f9" }}>
                    <img
                      src={activeBlog.image}
                      alt={activeBlog.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                  </div>
                  <div style={{ padding: "28px 32px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "15px", color: "#334155", fontSize: "15.5px", lineHeight: 1.85 }}>
                      {activeBlog.paragraphs.map((p, idx) => (
                        <p key={idx} style={{ margin: 0 }}>{p}</p>
                      ))}
                    </div>
                    {activeBlog.gallery && activeBlog.gallery.length > 1 && (
                      <div style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid #e2e8f0" }}>
                        <h4 style={{ fontFamily: "Montserrat, sans-serif", fontSize: "16px", fontWeight: 700, color: "#07294d", marginBottom: "16px" }}>
                          Event Photo Gallery
                        </h4>
                        <div className="row" style={{ rowGap: "16px" }}>
                          {activeBlog.gallery.map((imgSrc, gIdx) => (
                            <div key={gIdx} className="col-md-4 col-sm-6">
                              <img
                                src={imgSrc}
                                alt={`${activeBlog.title} ${gIdx + 1}`}
                                onClick={() => setLightboxImage(imgSrc)}
                                style={{
                                  width: "100%",
                                  height: "160px",
                                  objectFit: "cover",
                                  borderRadius: "6px",
                                  border: "1px solid #e2e8f0",
                                  cursor: "pointer",
                                }}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              </div>

              {/* Right Sidebar */}
              <div className="col-lg-4">
                <div style={{ marginBottom: "24px" }}>
                  <div
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "#07294d",
                      letterSpacing: "1px",
                      paddingBottom: "8px",
                      borderBottom: "2px solid #ffc600",
                      marginBottom: "14px",
                    }}
                  >
                    RELATED ICEIR EVENTS
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {ICEIR_BLOGS.filter((b) => b.slug !== activeBlog.slug)
                      .slice(0, 4)
                      .map((rel) => (
                        <Link
                          key={rel.id}
                          to={`/ICEIR/blog/${rel.slug}`}
                          style={{
                            display: "flex",
                            gap: "12px",
                            background: "#ffffff",
                            padding: "10px",
                            borderRadius: "8px",
                            border: "1px solid #e2e8f0",
                            textDecoration: "none",
                            alignItems: "center",
                          }}
                        >
                          <img
                            src={rel.image}
                            alt={rel.title}
                            style={{ width: "86px", height: "64px", objectFit: "cover", borderRadius: "6px", flexShrink: 0 }}
                          />
                          <div>
                            <span style={{ fontSize: "10px", fontWeight: 700, color: "#b6862c" }}>{rel.category}</span>
                            <div style={{ fontFamily: "Montserrat, sans-serif", fontSize: "12.5px", fontWeight: 700, color: "#07294d", lineHeight: 1.35 }}>
                              {rel.title}
                            </div>
                          </div>
                        </Link>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : subpageContent ? (
        <div
          onClick={(e) => {
            const anchor = e.target.closest("a");
            if (!anchor) return;
            const href = anchor.getAttribute("href");
            if (!href) return;
            if (
              href.toLowerCase().endsWith(".aspx") &&
              !href.startsWith("http")
            ) {
              e.preventDefault();
              const cleanPath = href.replace(/^\.?\//, "");
              navigate(`/ICEIR/${cleanPath}`);
            }
          }}
          dangerouslySetInnerHTML={{ __html: subpageContent.html }}
        />
      ) : (
        <div>
          {/*====== SLIDER PART START ======*/}
          <section
            id="slider-part"
            className="bg_cover"
            style={{
              position: "relative",
              backgroundImage: "url(https://www.iul.ac.in/ICEIR/image/RS.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center center",
              padding: "48px 20px 64px",
              textAlign: "center",
              overflow: "hidden",
              minHeight: "calc(100vh - 115px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
            data-overlay="6"
          >
            <div style={{ position: "relative", zIndex: 2 }}>
              <span
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "2px",
                  color: "#ffc600",
                  textTransform: "uppercase",
                }}
              >
                Integral Centre of Excellence for Interdisciplinary Research
              </span>
              <h1
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontSize: "clamp(2rem, 3.5vw, 3rem)",
                  fontWeight: 800,
                  color: "#ffffff",
                  margin: "8px 0 36px",
                }}
              >
                Research at a Glance
              </h1>
              <div
                style={{
                  position: "relative",
                  height: "490px",
                  perspective: "1200px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {ICEIR_SLIDES.map((slide, i) => {
                  let d = i - currentSlide;
                  if (d > ICEIR_SLIDES.length / 2) d -= ICEIR_SLIDES.length;
                  if (d < -ICEIR_SLIDES.length / 2) d += ICEIR_SLIDES.length;
                  const styleMap =
                    d === 0
                      ? { transform: "translateX(0) scale(1)", opacity: 1, zIndex: 5 }
                      : d === 1
                      ? { transform: "translateX(55%) scale(0.8) rotateY(-18deg)", opacity: 0.65, zIndex: 3 }
                      : d === -1
                      ? { transform: "translateX(-55%) scale(0.8) rotateY(18deg)", opacity: 0.65, zIndex: 3 }
                      : { transform: "translateX(0) scale(0.6)", opacity: 0, zIndex: 1 };
                  return (
                    <div
                      key={slide.id}
                      onClick={() => {
                        if (d === 0) {
                          setLightboxImage(slide.image);
                        } else {
                          setCurrentSlide(i);
                        }
                      }}
                      style={{
                        position: "absolute",
                        width: "800px",
                        maxWidth: "88vw",
                        aspectRatio: "16 / 9",
                        borderRadius: "12px",
                        overflow: "hidden",
                        background: "#fff",
                        border: d === 0 ? "2px solid #ffc600" : "1px solid #e2e8f0",
                        boxShadow: "0 20px 50px rgba(7, 41, 77, 0.14)",
                        transition: "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.65s ease",
                        cursor: "pointer",
                        ...styleMap,
                      }}
                    >
                      <img
                        src={slide.image}
                        alt={`Slide ${slide.id}`}
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      />
                    </div>
                  );
                })}
              </div>
              <div style={{ marginTop: "24px", display: "inline-flex", gap: "12px" }}>
                <button
                  type="button"
                  onClick={() =>
                    setCurrentSlide((prev) => (prev - 1 + ICEIR_SLIDES.length) % ICEIR_SLIDES.length)
                  }
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    border: "1px solid #cbd5e1",
                    background: "#fff",
                    color: "#07294d",
                    fontSize: "18px",
                    cursor: "pointer",
                  }}
                  aria-label="Previous slide"
                >
                  <i className="fa fa-angle-left" />
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentSlide((prev) => (prev + 1) % ICEIR_SLIDES.length)}
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    border: "1px solid #cbd5e1",
                    background: "#fff",
                    color: "#07294d",
                    fontSize: "18px",
                    cursor: "pointer",
                  }}
                  aria-label="Next slide"
                >
                  <i className="fa fa-angle-right" />
                </button>
              </div>
            </div>
          </section>
          {/*====== SLIDER PART ENDS ======*/}

          {/*====== INTEGRAL TIMES PART START ======*/}
          <IceirTimesSection />
          {/*====== INTEGRAL TIMES PART ENDS ======*/}
        </div>
      )}

      {/*====== FOOTER PART START ======*/}
      <footer id="footer-part">
        <div className="footer-top pt-40 pb-70">
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-6 col-md-6">
                <div className="footer-about mt-40">
                  <div className="logo logos" />
                  <p className="leads">{ICEIR_FOOTER.aboutText}</p>
                  <ul className="mt-20">
                    {ICEIR_HEADER.socials.map((soc) => (
                      <li key={soc.name}>
                        <a href={soc.href} aria-label={soc.name}>
                          <i className={`fa ${soc.icon}`} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="col-lg-3 col-md-6 col-sm-6">
                <div className="footer-link mt-40">
                  <div className="footer-title pb-25">
                    <h6>Our Links</h6>
                  </div>
                  <ul>
                    {ICEIR_FOOTER.links.map((link) => (
                      <li key={link.label}>
                        <Link to={link.href}>
                          <i className="fa fa-angle-right" />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="col-lg-3 col-md-6">
                <div className="footer-address mt-40">
                  <div className="footer-title pb-25">
                    <h6>Contact Us</h6>
                  </div>
                  <ul>
                    <li>
                      <div className="icon">
                        <i className="fa fa-home" />
                      </div>
                      <div className="cont">
                        <p>{ICEIR_FOOTER.address}</p>
                      </div>
                    </li>
                    <li>
                      <div className="icon">
                        <i className="fa fa-envelope-o" />
                      </div>
                      <div className="cont">
                        <p>{ICEIR_FOOTER.email}</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-copyright pt-10 pb-25">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-12">
                <div className="copyright text-md-left text-center pt-15">
                  <p style={{ textAlign: "center" }}>
                    <a
                      target="_blank"
                      rel="noopener noreferrer"
                      href={ICEIR_FOOTER.copyrightHref}
                      style={{ color: "#fff" }}
                    >
                      {ICEIR_FOOTER.copyrightPrefix}
                      <span style={{ color: "#ffc600" }}>
                        {ICEIR_FOOTER.copyrightHighlight}
                      </span>
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      {/*====== FOOTER PART ENDS ======*/}

      {/*====== BACK TO TOP PART START ======*/}
      {showBackToTop && (
        <a href="#" className="back-to-top" onClick={scrollToTop}>
          <i className="fa fa-angle-up" />
        </a>
      )}
      {/*====== BACK TO TOP PART ENDS ======*/}

      {/*====== LIGHTBOX MODAL ======*/}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            backgroundColor: "rgba(2, 16, 32, 0.9)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close"
            style={{
              position: "absolute",
              top: "20px",
              right: "28px",
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              border: "1px solid #ffc600",
              background: "#07294d",
              color: "#ffc600",
              fontSize: "24px",
              cursor: "pointer",
              lineHeight: 1,
            }}
          >
            &times;
          </button>
          <img
            src={lightboxImage}
            alt="Publication Full View"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "92vw",
              maxHeight: "88vh",
              objectFit: "contain",
              borderRadius: "10px",
              border: "2px solid #ffc600",
              boxShadow: "0 24px 80px rgba(0, 0, 0, 0.8)",
              background: "#ffffff",
            }}
          />
        </div>
      )}
    </div>
  );
}
