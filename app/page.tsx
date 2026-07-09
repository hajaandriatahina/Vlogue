import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import PostFeed from "@/components/home/PostFeed";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <PostFeed />
    </main>
  );
}