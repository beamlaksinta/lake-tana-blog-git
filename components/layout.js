// File: app/layout.js
import './globals.css';
import Navbar from './components/Navbar'; // ✅ Import the navbar

export const metadata = {
  title: 'Lake Tana Blog',
  description: 'A beautiful blog about Lake Tana',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar /> {/* ✅ Use it here so it appears on all pages */}
        {children}
      </body>
    </html>
  );
}