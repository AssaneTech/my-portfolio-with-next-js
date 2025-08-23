import Navbar from "../components/Navbar";
import Image from "next/image";

export default function Projects() {
  const projects = [
    { title: "Project One", img: "/project1.png", desc: "A web app built with React." },
    { title: "Project Two", img: "/project2.png", desc: "A machine learning project." },
  ];

  return (
    <>
      <main className="PageContent">
        <h1 className="MyTitles" >My Projects</h1>

        <div style={{ display: "flex", 
                      gap: "1.5rem",
                      justifyContent:"center",
                      textAlign:"center"
                      }}>
          {projects.map((p, i) => (
            <div key={i} style={{ border: "1px solid #ccc", padding: "1rem", borderRadius: "8px" }}>
              <Image src={p.img} alt={p.title} width={200} height={120} />
              <h2>{p.title}</h2>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
