import React from 'react';

const Projects = () => {
  return (
    <section id="projects">
      <div className="section-header reveal">
        <h2>Selected <span className="text-gradient">Projects</span></h2>
        <p>A showcase of robust architectural designs and interactive productions.</p>
      </div>
      <div className="project-category reveal">
        <h3 className="category-title"><i className="fa-solid fa-code"></i> Softwares</h3>
        <div className="projects-grid">
          <div className="project-card glass-panel reveal">
            <div className="project-img-wrapper">
              <div className="platform-card web">
                <i className="fa-solid fa-globe"></i> Web
              </div>
              <img src="/assets/Telecom.png" alt="Telecom Plan Comparator" className="project-img"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'; }} />
            </div>

            <div className="project-content">
              <h3>Telecom Comparator (2026)</h3>
              <p>Full-stack web application orchestrating secure APIs via Spring Boot and PostgreSQL. Deployed seamlessly to Render with complete CI/CD setup.</p>
              <div className="tags">
                <span className="tag">ReactJS</span>
                <span className="tag">Spring Boot</span>
                <span className="tag">PostgreSQL</span>
                <span className="tag">Render</span>
              </div>
              <div className="project-links-row">
                <a href="https://github.com/LochanDev/Telecom-Plan-comparator" target="_blank" rel="noreferrer" className="project-btn">
                  <i className="fa-brands fa-github"></i> Repository
                </a>
                <a href="https://telecom-plan-comparator-frontend-p33t.onrender.com" target="_blank" rel="noreferrer" className="project-btn primary-link">
                  <i className="fa-solid fa-external-link-alt"></i> Live Demo
                </a>
              </div>
            </div>
          </div>

          <div className="project-card glass-panel reveal">
            <div className="project-img-wrapper">
              <div className="platform-card web">
                <i className="fa-solid fa-globe"></i> Web
              </div>
              <img src="/assets/Spare-Parts-Inventory.png" alt="TaskFlow Manager" className="project-img"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'; }} />
            </div>
            <div className="project-content">
              <h3>Spare-Parts Inventory System (2026)</h3>
              <p>Full-stack web application orchestrating secure REST APIs via Spring Boot and PostgreSQL, with JWT-based authentication and role-based access control. </p>
              <div className="tags">
                <span className="tag">ReactJS</span>
                <span className="tag">Spring Boot</span>
                <span className="tag">Netlify</span>
                <span className="tag">Render</span>
              </div>
              <div className="project-links-row">
                <a href="https://github.com/SubLochan/Spare-Parts-Inventory-Frontend" target="_blank" rel="noreferrer" className="project-btn">
                  <i className="fa-brands fa-github"></i> Repository
                </a>
                <a href="https://spareparts-inventory.netlify.app" className="project-btn primary-link">
                  <i className="fa-solid fa-external-link-alt"></i> Live Demo
                </a>
              </div>
            </div>
          </div>

          <div className="project-card glass-panel reveal">
            <div className="project-img-wrapper">
              <div className="platform-card android">
                <i className="fa-brands fa-android"></i> Android
              </div>
              <img src="/assets/ManaVahana_Icon.png" alt="ManaVahana" className="project-img"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80'; }} />
            </div>
            <div className="project-content">
              <h3>ManaVahana (2026)</h3>
              <p>Offline-first Android application for vehicle, fuel/EV charging, service, expense, and document management. Implemented mileage tracking, automated document-expiry reminders, biometric/PIN-protected document access, and an encrypted Room-based local data layer.</p>
              <div className="tags">
                <span className="tag">Kotlin</span>
                <span className="tag">Jetpack Compose</span>
                <span className="tag">Room DB</span>
                <span className="tag">Android</span>
              </div>
              <div className="project-links-row">
                <a href="https://github.com/SubLochan/ManaVahna" target="_blank" rel="noreferrer" className="project-btn">
                  <i className="fa-brands fa-github"></i> Repository
                </a>
                <a href="https://manavahana.netlify.app" target="_blank" rel="noreferrer" className="project-btn primary-link">
                  <i className="fa-solid fa-external-link-alt"></i> Live Demo
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.Lochan.ManaVahana"
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn primary-link"
                >
                  <i className="fa-brands fa-google-play"></i> Play Store
                </a>
              </div>
            </div>
          </div>


          <div className="project-card glass-panel reveal">
            <div className="project-img-wrapper">
              <div className="platform-card web">
                <i className="fa-solid fa-shield-halved"></i> AI / Security
              </div>
              <img src="/assets/AdwareGuard.png" alt="AdwareGuard" className="project-img"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80'; }} />
            </div>
            <div className="project-content">
              <h3>AdwareGuard (2025 - 2026)</h3>
              <p>Multimodal Transformer-based Android adware &amp; malware classifier trained on 73,109 APKs across five public datasets. Uses a 360-dimensional feature vector with an attention-based explainability layer that flags risky permissions and aggressive ad networks. Achieved 96.8% accuracy and 0.987 ROC-AUC.</p>
              <div className="tags">
                <span className="tag">Python</span>
                <span className="tag">ReactJS</span>
                <span className="tag">FT-Transformer</span>
                <span className="tag">Explainable AI</span>
              </div>
              <div className="project-links-row">
                <a href="https://github.com/SubLochan/AdwareGuard_Final" target="_blank" rel="noreferrer" className="project-btn">
                  <i className="fa-brands fa-github"></i> Repository
                </a>
                 <a href="https://adwareguard.onrender.com/" target="_blank" className="project-btn primary-link">
                  <i className="fa-solid fa-external-link-alt"></i> Live Demo
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="project-category reveal">
        <h3 className="category-title"><i className="fa-solid fa-gamepad"></i> Games</h3>
        <div className="projects-grid">
          <div className="project-card glass-panel reveal">
            <div className="project-img-wrapper">
              <div className="platform-card android">
                <i className="fa-brands fa-android"></i> Android
              </div>
              <img src="/assets/TangleTrail.jpg" alt="TangleTrail" className="project-img"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80'; }} />
            </div>

            <div className="project-content">
              <h3>TangleTrail (2023 - 2024)</h3>
              <p>3D Adventure Android Mobile Game consisting of a maze and parkour.</p>
              <div className="tags">
                <span className="tag">Unreal Engine 5</span>
                <span className="tag">Blueprints</span>
                <span className="tag">Android SDK,NDK</span>
                <span className="tag">Gradle</span>
                <span className="tag">C++</span>
              </div>
              <div className="project-links-row">
                <a href="https://github.com/SubLochan/TangleTrail" target="_blank" rel="noreferrer" className="project-btn">
                  <i className="fa-brands fa-github"></i> Repository
                </a>
              </div>
            </div>
          </div>

          <div className="project-card glass-panel reveal">
            <div className="project-img-wrapper">
              <div className="platform-card desktop">
                <i className="fa-solid fa-desktop"></i> Desktop
              </div>
              <img src="/assets/operation_firestorm.png" alt="Operation Firestorm" className="project-img"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80'; }} />
            </div>
            <div className="project-content">
              <h3>Operation Firestorm (2023 - 2025)</h3>
              <p>Multiplayer Game Development in Unreal Engine 5. Built scalable multiplayer hosting infrastructure ensuring fluid synchronization and authoritative combat mechanics.</p>
              <div className="tags">
                <span className="tag">Unreal Engine 5</span>
                <span className="tag">Multiplayer</span>
                <span className="tag">C++</span>
              </div>
              <div className="project-links-row">
                <a href="https://github.com/SubLochan/OpreationFirestorm" target="_blank" rel="noreferrer" className="project-btn">
                  <i className="fa-brands fa-github"></i> Repository
                </a>
              </div>
            </div>
          </div>

          <div className="project-card glass-panel reveal">
            <div className="project-img-wrapper">
              <div className="platform-card android">
                <i className="fa-brands fa-android"></i> Android
              </div>
              <img src="/assets/legacies_untold.png" alt="Legacies Untold" className="project-img"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'; }} />
            </div>
            <div className="project-content">
              <h3>Legacies Untold (2025 - 2026)</h3>
              <p>RPG Mobile Project developed with Unreal Engine 5 (Published in Google Play). Deep progression logic and memory-optimized mobile scaling.</p>
              <div className="tags">
                <span className="tag">Unreal Engine 5</span>
                <span className="tag">Mobile Optimization</span>
              </div>
              <div className="project-links-row">
                <a href="https://github.com/SubLochan/ShadowBound" target="_blank" rel="noreferrer" className="project-btn">
                  <i className="fa-brands fa-github"></i> Repository
                </a>
                <a href="https://youtu.be/D7MnZhcHZO4?si=3zq4B5mbcSv6bruJ" target="_blank" rel="noreferrer" className="project-btn primary-link">
                  <i className="fa-solid fa-external-link-alt"></i> Live Demo
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.Lochan.Legacies_Untold"
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn primary-link"
                >
                  <i className="fa-brands fa-google-play"></i> Play Store
                </a>
              </div>
            </div>
          </div>

          <div className="project-card glass-panel reveal">
            <div className="project-img-wrapper">
              <div className="platform-card web">
                <i className="fa-solid fa-globe"></i> Web
              </div>
              <img src="/assets/RabbitRush.png" alt="Rabbit Rush" className="project-img"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'; }} />
            </div>
            <div className="project-content">
              <h3>Rabbit Rush (2026)</h3>
              <p>RabbitRush is a fast‑paced 2D adventure where a brave rabbit collects carrots while overcoming challenging levels.</p>
              <div className="tags">
                <span className="tag">ReactJS</span>
                <span className="tag">Vite</span>
                <span className="tag">JavaScript</span>
                <span className="tag">Netlify</span>
              </div>
              <div className="project-links-row">
                <a href="https://github.com/SubLochan/RabbitRush" target="_blank" rel="noreferrer" className="project-btn">
                  <i className="fa-brands fa-github"></i> Repository
                </a>
                <a href="https://rabbitrush.netlify.app" target="_blank" rel="noreferrer" className="project-btn primary-link">
                  <i className="fa-solid fa-external-link-alt"></i> Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>



      </div>
    </section>
  );
};
export default Projects;
