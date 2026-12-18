import {
  instagramIcon,
  tiktokIcon,
  youtubeIcon,
  facebookIcon,
  emailIcon,
  phoneIcon,
  locationIcon,
  logoIcon,
} from "../shared/icons.js";

export function createFooter() {
  const currentYear = new Date().getFullYear();

  return `
    <footer class="footer" role="contentinfo">
      <div class="container footer__container">
        <div class="footer__main">
          <div class="footer__brand">
            <a href="/" class="footer__logo" aria-label="Hormunity home">
              ${logoIcon}
            </a>
            
            <p class="footer__description">
              With a robust foundation in functional medicine, we specialize in addressing the root causes of health.
            </p>
            
            <div class="footer__socials" role="list" aria-label="Social links">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="footer__social-link" aria-label="Instagram">
                ${instagramIcon}
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" class="footer__social-link" aria-label="TikTok">
                ${tiktokIcon}
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" class="footer__social-link" aria-label="YouTube">
                ${youtubeIcon}
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="footer__social-link" aria-label="Facebook">
                ${facebookIcon}
              </a>
            </div>
          </div>
         <div class="footer__columns">
          <nav class="footer__nav" aria-label="Quick links">
            <div class="footer__nav-column">
              <h3 class="footer__nav-title">Quick links</h3>
              <ul class="footer__nav-list">
                <li><a href="#shop" class="footer__nav-link">Shop</a></li>
                <li><a href="#blood-tests" class="footer__nav-link">Blood tests</a></li>
                <li><a href="#labworks" class="footer__nav-link">Labworks</a></li>
                <li><a href="#articles" class="footer__nav-link">Articles</a></li>
              </ul>
            </div>
            
            <div class="footer__nav-column">
              <h3 class="footer__nav-title">About</h3>
              <ul class="footer__nav-list">
                <li><a href="#how-it-works" class="footer__nav-link">How it works</a></li>
                <li><a href="#contact" class="footer__nav-link">Contact us</a></li>
                <li><a href="#faq" class="footer__nav-link">FAQ</a></li>
              </ul>
            </div>
          </nav>

          <div class="footer__contact">
              <h3 class="footer__contact-title">Contact us</h3>            
              <address class="footer__contact-list">
              <a href="mailto:info@hormunity.com" class="footer__contact-item">
                <span class="footer__contact-icon">${emailIcon}</span>
                <span>info@hormunity.com</span>
              </a>
  
              <a href="tel:+17755256771" class="footer__contact-item">
                <span class="footer__contact-icon">${phoneIcon}</span>
                <span>+1 (775) 525-6771</span>
              </a>
  
              <div class="footer__contact-item footer__contact-item--address">
                <span class="footer__contact-icon">${locationIcon}</span>
                <span>
                  3495 Lakeside Drive<br>
                  Pmb 1261<br>
                  Reno, NV 89509, USA
                </span>
              </div>
            </address>
          </div>
        </div>
        </div>

        <div class="footer__bottom">
          <p class="footer__copyright">
            © 2022 – ${currentYear} Hormunity LLC.All rights reserved
          </p>
          
          <div class="footer__legal">
            <a href="#privacy-policy" class="footer__legal-link">Privacy Policy</a>
            <a href="#terms-conditions" class="footer__legal-link">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
