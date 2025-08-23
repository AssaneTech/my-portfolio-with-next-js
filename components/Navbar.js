import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="Navbar">

      <Link className= "ElementNavbar" href="/">Home</Link> |{" "}
      <Link className= "ElementNavbar" href="/about">About</Link> |{" "}
      <Link className= "ElementNavbar" href="/projects">Projects</Link> |{" "}
      <Link className= "ElementNavbar" href="/contact">Contact</Link>
    </nav>
  );
}
