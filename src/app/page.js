import Navheader from "@/app/components/Navbar/Navheader";
import Camera from "@/app/components/Camera/Camera";
import Footer from "@/app/components/Footer/Footer";

export default function Home() {
  return (
    <main className="bg-gray-500 min-h-screen py-8">
      <div className="max-w-2xl mx-auto space-y-8 px-4">
        <Navheader />
        <Camera />
        <Footer />
      </div>
    </main>
  );
}
