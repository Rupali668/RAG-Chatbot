import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
// import Quote from "@/components/quote/Quote";

export default function Home() {
  return (
    <main className="grid-background min-h-screen">

      <Navbar />

      <div className="page-top">
        <Hero />
      
      </div>

    </main>
  );
}