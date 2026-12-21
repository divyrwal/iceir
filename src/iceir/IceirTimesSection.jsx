import React from "react";
import { Link } from "react-router-dom";
import { ICEIR_BLOGS } from "./iceirBlogsData";

const SDG_COLORS = {
  "SDG 3": "#4c9f38",
  "SDG 4": "#c5192d",
  "SDG 8": "#a21942",
  "SDG 9": "#fd6925",
  "SDG 17": "#19486a",
};

export default function IceirTimesSection() {
  const symmetricBlogs = ICEIR_BLOGS.slice(0, Math.floor(ICEIR_BLOGS.length / 3) * 3);

  return (
    <section
      id="integral-times"
      style={{
        backgroundColor: "#f8fafc",
        padding: "56px 24px 64px",
        borderTop: "1px solid #e6eaf0",
      }}
    >
      <style>{`
        .iceir-event-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          overflow: hidden;
          height: 100%;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 14px rgba(7, 41, 77, 0.05);
          cursor: pointer;
          text-decoration: none;
          transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
        }
        .iceir-event-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 30px rgba(7, 41, 77, 0.12);
          border-color: #ffc600;
        }
        .iceir-event-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }
        .iceir-event-card:hover img {
          transform: scale(1.04);
        }
      `}</style>

      <div className="container-fluid px-4 px-lg-5" style={{ maxWidth: "1440px", margin: "0 auto" }}>
        <div
          style={{
            background: "#ffffff",
            borderRadius: "6px",
            boxShadow: "0 10px 30px rgba(7, 41, 77, 0.08)",
            borderTop: "3px solid #ffc600",
            borderBottom: "3px solid #07294d",
            padding: "32px 32px 28px",
          }}
        >
          <div style={{ marginBottom: "28px" }}>
            <h2
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "28px",
                fontWeight: 700,
                color: "#07294d",
                letterSpacing: "0.5px",
                marginBottom: "6px",
              }}
            >
              <span style={{ color: "#b6862c" }}>ICEIR</span> EVENTS
            </h2>
            <p style={{ fontSize: "14px", color: "#64748b", margin: 0 }}>
              Latest from ICEIR — workshops, training programmes, and research milestones ({symmetricBlogs.length} reports)
            </p>
          </div>

          <div className="row" style={{ rowGap: "20px" }}>
            {symmetricBlogs.map((blog) => (
              <div key={blog.id} className="col-lg-4 col-md-6">
                <Link
                  to={`/ICEIR/blog/${blog.slug}`}
                  className="iceir-event-card"
                >
                  <div style={{ height: "245px", overflow: "hidden", background: "#f1f5f9" }}>
                    <img src={blog.image} alt={blog.title} />
                  </div>
                  <div style={{ padding: "18px 20px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px" }}>
                      <span
                        style={{
                          fontSize: "10px",
                          fontWeight: 700,
                          color: "#07294d",
                          letterSpacing: "0.6px",
                        }}
                      >
                        {blog.category}
                      </span>
                      {blog.sdgs.map((sdg) => (
                        <span
                          key={sdg}
                          style={{
                            fontSize: "10px",
                            fontWeight: 700,
                            color: "#ffffff",
                            backgroundColor: SDG_COLORS[sdg] || "#07294d",
                            padding: "2px 6px",
                            borderRadius: "3px",
                          }}
                        >
                          {sdg}
                        </span>
                      ))}
                    </div>
                    <h3
                      style={{
                        fontFamily: "Montserrat, sans-serif",
                        fontSize: "15.5px",
                        fontWeight: 700,
                        lineHeight: 1.45,
                        color: "#07294d",
                        margin: 0,
                      }}
                    >
                      {blog.title}
                    </h3>
                    <span style={{ fontSize: "12px", color: "#64748b", marginTop: "auto" }}>
                      {blog.date} • Read Report →
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
