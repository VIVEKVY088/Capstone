const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>&copy; {new Date().getFullYear()} Pizzeria. Fresh pizza, made with love.</p>
        <p>45 min delivery</p>
      </div>
    </footer>
  );
};

export default Footer;