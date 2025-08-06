// app/components/footer.jsx
export default function footer() {
  return (
    <footer className="bg-blue-100 text-center text-gray-600 py-4 mt-12">
      <p>&copy; {new Date().getFullYear()} Lake Tana Blog. All rights reserved.</p>
    </footer>
  );
}