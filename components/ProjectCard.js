import Image from "next/image";

export default function ProjectCard({ title, description, image, link }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "12px",
      overflow: "hidden",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      width: "280px",
      textAlign: "center",
      background: "white",
      transition: "transform 0.2s ease"
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
    onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
    >
      <Image 
        src={image} 
        alt={title} 
        width={280} 
        height={180} 
        style={{ objectFit: "cover" }}
      />
      <div style={{ padding: "1rem" }}>
        <h3 style={{ marginBottom: "0.5rem" }}>{title}</h3>
        <p style={{ fontSize: "0.9rem", color: "#555" }}>{description}</p>
        {link && (
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              marginTop: "0.8rem",
              padding: "0.5rem 1rem",
              background: "#0070f3",
              color: "white",
              borderRadius: "6px",
              textDecoration: "none"
            }}
          >
            View Project
          </a>
        )}
      </div>
    </div>
  );
}
