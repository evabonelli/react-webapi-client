//import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* <Navbar /> */}
      <h1>Benvenuto nella Home</h1>
      
      <p>Questa è la homepage</p>
      <br />
      <Link href="/post">Vai alla lista dei Post</Link>
    </>
  )
}