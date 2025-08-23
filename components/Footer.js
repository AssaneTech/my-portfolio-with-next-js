export default function Footer() {
  return (

    <footer className="Footer">

      <p classname = "pFooter" >© {new Date().getFullYear()} Assane Diouf. All Rights Reserved.</p>
      <p className = "pFooter" >
        <a  className="apFooter"
            href="https://github.com/AssaneTech" 
            target="_blank" rel="noopener noreferrer" >
          GitHub
        </a>
        |
        <a  className="apFooter"
            href="https://linkedin.com/in/assanediouf-8695b6315/"
            target="_blank" rel="noopener noreferrer" >
          LinkedIn
        </a>
        |
        <a  className="apFooter"
            href="mailto:assanediouf0063@gmail.com" >
            Email
        </a>
      </p>
    </footer>
    
  );
}
