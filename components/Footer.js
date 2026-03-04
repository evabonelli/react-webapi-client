import Link from "next/link";

export default function Footer() {

  return (
    <div className="footer">
        <p>Qui c'è il footer</p>
        <p>Premi qui per tornare alla <Link className="footer-link" href="/">Home</Link></p>
        <p>Leggi le nostre policy</p>
    </div>
  );
}