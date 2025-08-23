import styles from "../styles/Home.module.css";
import Link from "next/link";
import Image from "next/image"; 

export default function FirstPage() {
  return (
        <main className={styles.hero}>
          <Image
            src="/myprofil.jpg"
            alt="Profile Picture"
            width={150}
            height={150}
            className={styles.profileImage}
          />
          <h1 style={{fontFamily:"serif"}}>HI, I'M ASSANE</h1>
          <p  style={{  fontFamily:"serif", 
                        fontWeight:"bold"}}>
            I am Assane Diouf, an engineer in training specialized 
            in computer science and civil engineering. I have a strong 
            background in software development, mathematics, and network systems. 
            I am passionate about technology, learning new skills, and 
            applying them to solve real-world problems.
          </p>
          <a  href="/projects" className={styles.ctaButton}
              style={{  fontFamily:"serif",
                        fontWeight:"bold", 
                        border:"solid 5px blue",
                        color:"blue"}}>
              View My Projects
          </a>
        </main>
    );
}