import Navbar from "../components/Navbar";

export default function Contact() {
  return (
    <>
      <main className="PageContent">
        <h1 className="MyTitles">Contact Me</h1>
        <form>
          <input type="text" placeholder="Your Name" /><br />
          <input type="email" placeholder="Your Email" /><br />
          <textarea placeholder="Your Message"></textarea><br />
          <button type="submit">Send</button>
        </form>
      </main>
    </>
  );
}
