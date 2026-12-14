import React from 'react';
import { Link } from 'react-router-dom';

import ContactIcons from '../Contact/ContactIcons';

const { PUBLIC_URL } = process.env; // set automatically from package.json:homepage

const SideBar = () => (
  <section id="sidebar">
    <section id="intro">
      <Link to="/" className="logo">
        <img src={`${PUBLIC_URL}/images/me.jpg`} alt="" />
      </Link>
      <header>
        <h2>Alex Keth</h2>
        <p>
          <a href="mailto:alexketh@gmail.com">alexketh@gmail.com</a>
        </p>
      </header>
    </section>

    <section className="blurb">
      <h2>About</h2>
      <p>
        Hi, I&apos;m Alex, an Integration Specialist at
        the <a href="https://www.dmv.ca.gov/">California Department of Motor Vehicles</a>,
        where I help development teams design and build MuleSoft APIs.
        Before that, I was a Junior Software Engineer
        at <a href="https://www.fire-engine-red.com/">Fire Engine RED</a>,
        focused on front-end development. I studied Computer Science
        at <a href="https://catalog.csus.edu/colleges/engineering-computer-science/computer-science/bs-in-computer-science/">California State University, Sacramento</a>.
      </p>
      <ul className="actions">
        <li>
          {!window.location.pathname.includes('/resume') ? (
            <Link to="/resume" className="button">
              Learn More
            </Link>
          ) : (
            <Link to="/about" className="button">
              About Me
            </Link>
          )}
        </li>
      </ul>
    </section>

    <section id="footer">
      <ContactIcons />
      <p className="copyright">
        &copy; Alex Keth <Link to="/">https://alexketh.github.io/personal-site/</Link>.
      </p>
    </section>
  </section>
);

export default SideBar;
