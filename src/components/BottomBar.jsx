import { FaHeart } from 'react-icons/fa';

export default function BottomBar() {
  return (
    <footer
      style={{
        backgroundColor: '#101010',
        color: '#ffffff',
        padding: '0.5rem 1.25rem',
        fontFamily: "'Quicksand', sans-serif",
        fontWeight: 700,
        fontSize: '0.8rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.35rem',
      }}
    >
      <span>© {new Date().getFullYear()} Made with</span>
      <FaHeart color="#ef4444" size={12} aria-label="love" />
      <span>by Himanshu Balani</span>
    </footer>
  );
}