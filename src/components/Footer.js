import React from "react";
import "../style.css";

import lugaLogo from "url:../images/LUGU.png";
import instagramIcon from "url:../images/Instagram.png";
import facebookIcon from "url:../images/facebook.jpg";
import xIcon from "url:../images/X_logo.jpg";
import youtubeIcon from "url:../images/Youtube.png";

import fifaLogo from "url:../images/fifa.png";
import adidasLogo from "url:../images/adidas.jpg";
import nikeLogo from "url:../images/Nike.jpg";
import rolexLogo from "url:../images/Rolex Logo.png";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="foodbite-footer" aria-label="FOOD-BITE Footer"
>
      <motion.div className="foodbite-footer__glass"
          initial={{
    opacity: 0,
    y: 500,
  }}
  whileInView={{
    opacity: 1,
    y: 0,
  }}
  viewport={{
    once: false,
    amount: 0.3,
  }}
  transition={{
    duration: 1,
  }}>
        <div className="foodbite-footer__top">
          <div className="foodbite-footer__brand">
            <div className="foodbite-footer__brand-logoWrap">
              <motion.img className="foodbite-footer__brand-logo"
                     whileHover={{
    rotate: 360,
    scale: 1.3,
  }}
  transition={{
    duration: 0.8,
  }}
                src={lugaLogo}
                alt="FOOD-BITE logo"
              />
            </div>

            <div className="foodbite-footer__brand-text">
              <h3 className="foodbite-footer__brand-title">FOOD-BITE</h3>
              <p className="foodbite-footer__brand-desc">
                Premium football &amp; food vibes — fresh flavors, fast delivery, and
                gold-neon energy in every bite.
              </p>
            </div>
            <div className="partners">
              <p>Official Partners</p>
              <div className="partners-img">
                <img id="Fifa26" src={fifaLogo} alt="Fifa" />
                <img id="Adidas" src={adidasLogo} alt="Adidas" />
                <img id="Nike" src={nikeLogo} alt="Nike" />
                <img id="Rolex" src={rolexLogo} alt="Rolex" />
              </div>
            </div>
          </div>

          <div className="foodbite-footer__grid">
            <div className="foodbite-footer__col">
              <h4 className="foodbite-footer__heading">Quick Links</h4>
              <ul className="foodbite-footer__list">
                <li>
                  <a className="foodbite-footer__link" href="/">
                    Home
                  </a>
                </li>
                <li>
                  <a className="foodbite-footer__link" href="/menu">
                    Menu
                  </a>
                </li>
                <li>
                  <a className="foodbite-footer__link" href="/track">
                    Track Order
                  </a>
                </li>
                <li>
                  <a className="foodbite-footer__link" href="/cart">
                    Cart
                  </a>
                </li>
              </ul>
            </div>

            <div className="foodbite-footer__col">
              <h4 className="foodbite-footer__heading">About Food-Bite</h4>
              <ul className="foodbite-footer__list">
                <li>
                  <a className="foodbite-footer__link" href="/about">
                    Our Story
                  </a>
                </li>
                <li>
                  <a className="foodbite-footer__link" href="/freshness">
                    Freshness Promise
                  </a>
                </li>
                <li>
                  <a className="foodbite-footer__link" href="/offers">
                    Offers & Combos
                  </a>
                </li>
              </ul>
            </div>

            <div className="foodbite-footer__col">
              <h4 className="foodbite-footer__heading">Customer Support</h4>
              <ul className="foodbite-footer__list">
                <li>
                  <a className="foodbite-footer__link" href="/support">
                    Help Center
                  </a>
                </li>
                <li>
                  <a className="foodbite-footer__link" href="/returns">
                    Returns
                  </a>
                </li>
                <li>
                  <a className="foodbite-footer__link" href="/faq">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="foodbite-footer__col">
              <h4 className="foodbite-footer__heading">Contact Info</h4>
              <div className="foodbite-footer__contact">
                <p className="foodbite-footer__contactLine">
                  <span className="foodbite-footer__contactLabel">Phone:</span>{" "}
                  <a className="foodbite-footer__link" href="tel:+10000000000">
                    +1 (000) 000-0000
                  </a>
                </p>
                <p className="foodbite-footer__contactLine">
                  <span className="foodbite-footer__contactLabel">Email:</span>{" "}
                  <a
                    className="foodbite-footer__link"
                    href="mailto:support@food-bite.com"
                  >
                    support@food-bite.com
                  </a>
                </p>
                <p className="foodbite-footer__contactLine">
                  <span className="foodbite-footer__contactLabel">Hours:</span>{" "}
                  Daily • 11:00 AM - 11:00 PM
                </p>
              </div>

              <div className="foodbite-footer__social" aria-label="Social links">
                <a
                  className="foodbite-footer__socialIcon"
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <img
                    className="foodbite-footer__socialImg"
                    src={instagramIcon}
                    alt="Instagram"
                  />
                </a>

                <a
                  className="foodbite-footer__socialIcon"
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                >
                  <img
                    className="foodbite-footer__socialImg"
                    src={facebookIcon}
                    alt="Facebook"
                  />
                </a>

                <a
                  className="foodbite-footer__socialIcon"
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Twitter / X"
                >
                  <img
                    className="foodbite-footer__socialImg"
                    src={xIcon}
                    alt="X"
                  />
                </a>

                <a
                  className="foodbite-footer__socialIcon"
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                >
                  <img
                    className="foodbite-footer__socialImg"
                    src={youtubeIcon}
                    alt="YouTube"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="foodbite-footer__bottom">
          <div className="foodbite-footer__divider" />
          <p className="foodbite-footer__copyright">
            © {new Date().getFullYear()} FOOD-BITE. All rights reserved.
          </p>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
