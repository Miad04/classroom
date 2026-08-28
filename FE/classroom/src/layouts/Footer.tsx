function Footer() {
  return (
    <footer className="footer flex items-center justify-center bg-gray-800 text-gray-400 text-xs">
      <p>&copy; {new Date().getFullYear()} Mart — Hệ thống quản lý bán hàng</p>
    </footer>
  );
}

export default Footer;