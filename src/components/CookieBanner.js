import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "../assets/styles/CookieBanner.css"; // Importo CSS-in

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const hasAcceptedCookies = localStorage.getItem("cookiesAccepted");

    // Shfaqet vetëm në faqen kryesore ("/") dhe nëse nuk është pranuar më parë
    if (!hasAcceptedCookies && location.pathname === "/") {
      setVisible(true);
    }
  }, [location]);

  const handleAccept = () => {
    localStorage.setItem("cookiesAccepted", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-banner">
      <p>Diese Website verwendet Cookies, um Ihnen die bestmögliche Erfahrung zu bieten.</p>
      <div>
        <button className="accept" onClick={handleAccept}>Akzeptieren</button>
        <button className="decline" onClick={handleAccept}>Ablehnen</button>
      </div>
    </div>
  );
};

export default CookieBanner;
