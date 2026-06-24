// shared.js - Navbar & Footer HTML injected into every page

const NAVBAR_HTML = `
<div class="top-bar">
  <div class="container d-flex justify-content-between align-items-center">
    <div>📞 +92-310-9712380 &nbsp;|&nbsp; ✉️ <a href="mailto:M.Awais@gmail.com">M.Awais@gmail.com</a></div>
    <div>ISSN: 2789-4321 &nbsp;|&nbsp; Impact Factor: 4.87 &nbsp;|&nbsp; <a href="pages/login.html">Author Login</a></div>
  </div>
</div>
<nav class="navbar navbar-expand-lg navbar-main">
  <div class="container">
    <a class="navbar-brand" href="../index.html">
      <div class="brand-logo">RN</div>
      <div>
        <span class="brand-text">Research Nexus</span>
        <span class="brand-sub">International Journal</span>
      </div>
    </a>
    <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="mainNav">
      <ul class="navbar-nav ms-auto align-items-lg-center gap-1">
        <li class="nav-item"><a class="nav-link" href="../index.html">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="pages/about.html">About Us</a></li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Publications</a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#">Current Issue</a></li>
            <li><a class="dropdown-item" href="#">Archives</a></li>
            <li><a class="dropdown-item" href="#">Most Read</a></li>
          </ul>
        </li>
        <li class="nav-item"><a class="nav-link" href="pages/events.html">Events</a></li>
        <li class="nav-item"><a class="nav-link" href="pages/contact.html">Contact</a></li>
        <li class="nav-item ms-lg-2">
          <a class="nav-link btn-submit-nav" href="pages/submit.html">Submit Paper</a>
        </li>
      </ul>
    </div>
  </div>
</nav>`;

const FOOTER_HTML = `
<footer class="footer-main">
  <div class="container">
    <div class="row g-4">
      <div class="col-lg-4">
        <div class="footer-brand">
          <div class="d-flex align-items-center gap-2 mb-2">
            <div class="brand-logo" style="background:#d4a017;color:#1a3a5c;">RN</div>
            <div>
              <div class="brand-text" style="color:white;font-size:1.1rem;">Research Nexus</div>
              <div class="brand-sub">International Journal</div>
            </div>
          </div>
        </div>
        <p style="font-size:0.85rem;line-height:1.7;">A peer-reviewed, open-access journal committed to advancing knowledge across natural sciences, engineering, social sciences, and humanities.</p>
        <div class="d-flex gap-2 mt-3">
          <a href="#" class="btn btn-sm btn-outline-light">Scholar</a>
          <a href="#" class="btn btn-sm btn-outline-light">Scopus</a>
          <a href="#" class="btn btn-sm btn-outline-light">WoS</a>
        </div>
      </div>
      <div class="col-lg-2 col-6">
        <h6>Quick Links</h6>
        <ul class="footer-links">
          <li><a href="#">For Authors</a></li>
          <li><a href="#">For Reviewers</a></li>
          <li><a href="#">Editorial Board</a></li>
          <li><a href="#">Submission Guide</a></li>
          <li><a href="#">Ethics Policy</a></li>
        </ul>
      </div>
      <div class="col-lg-2 col-6">
        <h6>Research Areas</h6>
        <ul class="footer-links">
          <li><a href="#">Computer Science</a></li>
          <li><a href="#">Engineering</a></li>
          <li><a href="#">Life Sciences</a></li>
          <li><a href="#">Social Sciences</a></li>
          <li><a href="#">Mathematics</a></li>
        </ul>
      </div>
      <div class="col-lg-4">
        <h6>Newsletter</h6>
        <p style="font-size:0.82rem;margin-bottom:12px;">Latest issues aur updates ke liye subscribe karein.</p>
        <div class="input-group mb-3">
          <input type="email" class="form-control" placeholder="Email address">
          <button class="btn" style="background:#d4a017;color:#1a3a5c;font-weight:700;font-size:0.82rem;">Subscribe</button>
        </div>
        <h6 style="margin-top:18px;">Follow Us</h6>
        <div class="d-flex gap-2">
          <a href="#" class="btn btn-sm" style="background:rgba(255,255,255,0.1);color:white;font-size:0.75rem;">LinkedIn</a>
          <a href="#" class="btn btn-sm" style="background:rgba(255,255,255,0.1);color:white;font-size:0.75rem;">Twitter/X</a>
          <a href="#" class="btn btn-sm" style="background:rgba(255,255,255,0.1);color:white;font-size:0.75rem;">ResearchGate</a>
        </div>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <div class="container">
      © 2025 Research Nexus International Journal. All rights reserved. &nbsp;|&nbsp; ISSN 2789-4321 &nbsp;|&nbsp;
      <a href="#" style="color:rgba(255,255,255,0.4);">Privacy Policy</a> &nbsp;|&nbsp;
      <a href="#" style="color:rgba(255,255,255,0.4);">Terms of Use</a>
    </div>
  </div>
</footer>`;

// Inject on DOM load
document.addEventListener('DOMContentLoaded', function () {
  const navEl = document.getElementById('site-navbar');
  const footEl = document.getElementById('site-footer');
  if (navEl) navEl.innerHTML = NAVBAR_HTML;
  if (footEl) footEl.innerHTML = FOOTER_HTML;

  // Highlight active nav link
  const links = document.querySelectorAll('.navbar-main .nav-link');
  links.forEach(link => {
    if (link.href === window.location.href) link.classList.add('active');
  });
});
