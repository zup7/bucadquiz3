import React from 'react';

const Footer = ({ 
  companyName = 'BucadQuiz',
  description = 'Professional services platform connecting experts with clients.',
  showSocial = true,
  showLinks = true,
  customContent
}) => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#' },
    { name: 'About', href: '#' },
    { name: 'Contact', href: '#' }
  ];

  const supportLinks = [
    { name: 'Help Center', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'FAQ', href: '#' }
  ];

  const socialLinks = [
    { name: 'Facebook', icon: 'f', href: '#' },
    { name: 'Twitter', icon: '𝕏', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'LinkedIn', icon: 'in', href: '#' }
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Top Section */}
        <div className="footer-top">
          <div className="footer-section">
            <h4 className="footer-title">{companyName}</h4>
            <p className="footer-description">{description}</p>
            {showSocial && (
              <div className="footer-social">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="social-link"
                    title={link.name}
                    rel="noopener noreferrer"
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          {showLinks && (
            <>
              <div className="footer-section">
                <h4 className="footer-title">Quick Links</h4>
                <ul className="footer-links">
                  {quickLinks.map((link) => (
                    <li key={link.name}>
                      <a href={link.href}>{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer-section">
                <h4 className="footer-title">Support</h4>
                <ul className="footer-links">
                  {supportLinks.map((link) => (
                    <li key={link.name}>
                      <a href={link.href}>{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {customContent && (
            <div className="footer-section">
              {customContent}
            </div>
          )}
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} {companyName}. All rights reserved.
          </p>
          <p className="footer-credit">
            Made with ❤️ by BucadQuiz Team
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
