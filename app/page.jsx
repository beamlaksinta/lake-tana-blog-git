 // app/page.js
import Navbar from '/components/Navbar.js';
import Footer from '/components/Footer.js';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 text-gray-800">
      <Navbar />
      <section className="max-w-4xl mx-auto py-16 px-6">
        <h1 className="text-4xl font-bold mb-6">Welcome to Lake Tana Blog 🌊</h1>
        <p className="text-lg leading-relaxed">
          Lake Tana is Ethiopia’s largest lake, rich with culture, history, and natural beauty. On this blog, you’ll find stories, pictures, and thoughts about Lake Tana.
        </p>
        <p className="mt-4 text-lg">
          Explore the <a href="/blog" className="text-blue-600 underline">Blog</a> page to see posts and leave your thoughts!
        </p>
        <img src="/20250516_183523.jpg" alt="Lake Tana" className="mt-6 rounded-xl shadow-lg" />
      </section>
      <Footer />
    </main>
  );
}