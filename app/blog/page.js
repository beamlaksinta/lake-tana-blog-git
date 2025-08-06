'use client';

import { useEffect, useState } from 'react';

export default function BlogContent() {
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    comment: '',
  });

  // Load blog posts
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts?_limit=5`)
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  // Load saved comments from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('comments');
      if (saved) {
        setComments(JSON.parse(saved));
      }
    }
  }, []);
  // Load blog posts
  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts?_limit=5`)
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  // Save comments to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('comments', JSON.stringify(comments));
    }
  }, [comments]);

  // Handle comment submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const newComment = {
      ...form,
      date: new Date().toLocaleString(),
    };
    setComments([newComment, ...comments]);
    setForm({ name: '', email: '', comment: '' });
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* 📝 Blog Notes Section */}
      <section className="mb-8">
        <h1 className="text-3xl font-bold mb-2">🌊 Lake Tana Blog</h1>
        <p className="text-gray-700">
          Welcome to the Lake Tana Blog! Here, you'll discover insights, history, and beauty about Ethiopia's largest lake — its islands, monasteries, biodiversity, and cultural importance. 🌿🛶
          The lake is dotted with more than 30 islands, many of which host ancient monasteries that date back to the 14th century. These religious sites are rich in Ethiopian Orthodox history and heritage.
           Local communities depend on Lake Tana for fishing, farming, and transport. However, the lake faces environmental threats such as water hyacinth infestation, pollution, and unsustainable farming practices.
            By learning more about Lake Tana, we can raise awareness and advocate for its preservation. Join us in celebrating and protecting this national treasure.
        </p>
      </section>

      {/* 📬 Latest Blog Posts */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Latest Blog Posts</h2>
        <ul className="space-y-4">
          {posts.map(post => (
            <li key={post.id} className="border p-4 rounded shadow bg-white">
              <h3 className="font-semibold text-lg mb-1">{post.title}</h3>
              <p className="text-gray-700">{post.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 💬 Comment Form */}
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-2">Leave a Comment</h2>
        <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 rounded shadow">
          <input
            type="text"
            placeholder="Your Name"
            className="border w-full p-2 rounded"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border w-full p-2 rounded"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <textarea
            placeholder="Your Comment"
            className="border w-full p-2 rounded"
            value={form.comment}
            onChange={(e) => setForm({ ...form, comment: e.target.value })}
            required
          ></textarea>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Submit
          </button>
        </form>
      </section>

      {/* 🗨️ All Comments */}
      <section>
        <h3 className="text-lg font-semibold mb-2">All Comments</h3>
        <ul className="space-y-2">
          {comments.map((c, index) => (
            <li key={index} className="border p-2 rounded bg-white">
              <p className="font-semibold">{c.name} ({c.email})</p>
              <p>{c.comment}</p>
              <p className="text-sm text-gray-500">{c.date}</p>
            </li>
          ))}
        </ul>
      </section>

{/* 🔙 Back to Home Link */}
      <div className="mt-10 text-center">
        <a
          href="/"
          className="inline-block bg-gray-100 text-blue-700 px-4 py-2 rounded hover:bg-gray-200 transition"
        >
          ← Back to Home
        </a>
      </div>
    </div>
  );
}
