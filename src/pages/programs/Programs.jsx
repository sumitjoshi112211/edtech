import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import ProgramCard from "../../components/cards/ProgramCard";
import { allPrograms } from "../../data/programsData";

// Footer Component
const Footer = () => {
  const location = useLocation();

  const handleAllProgramsClick = () => {
    if (location.pathname === "/programs") {
      window.scrollTo(0, 0);
    }
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#020617] py-20">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 text-center text-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mb-16">
          
          <div className="text-left">
            <h3 className="text-2xl font-bold mb-4">Macky's Tech</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              Building careers • Empowering skills • Driving innovation
            </p>
          </div>

          <div className="text-left">
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-200 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/programs"
                  onClick={handleAllProgramsClick}
                  className="text-gray-200 hover:text-white transition-colors"
                >
                  All Programs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-200 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="text-left">
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-200">info@mackystech.in</li>
              <li className="text-gray-200">+91 8235910315</li>
              <li className="text-gray-200">Silicon Valley, CA 94025</li>
            </ul>
          </div>
        </div>

        <div className="text-center mb-8">
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-white text-slate-900 rounded-full font-semibold hover:bg-gray-200 transition-all duration-300"
            onClick={() => window.scrollTo(0, 0)}
          >
            ← Back to Home
          </Link>
        </div>

        <div className="w-full h-px bg-white/20 my-10" />
        <p className="text-sm text-gray-300">
          ©️ {new Date().getFullYear()} Macky's Tech. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

const Programs = () => {
  const cardsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".program-card");
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (cardsRef.current) {
      observer.observe(cardsRef.current);
    }

    return () => {
      if (cardsRef.current && observer) {
        observer.unobserve(cardsRef.current);
        observer.disconnect();
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h1 className="text-5xl font-bold text-gray-900 text-center mb-16">
          Our Programs
        </h1>

        {/* Program Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {allPrograms.map((program) => (
            <div
              key={program.id}
              className="program-card"
              style={{
                opacity: 0,
                transform: "translateY(40px)",
                transition: "all 0.6s ease-out",
              }}
            >
              <ProgramCard {...program} />
            </div>
          ))}
        </div>
      </div>

      {/* IMAGE CARD SECTION FIXED */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
            Explore Our Programs
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {allPrograms.map((program) => (
              <Link
                key={program.id}
                to={program.link}
                className="group transform transition-all duration-300 hover:scale-105"
              >
                <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white text-lg font-bold text-center">
                        {program.title}
                      </h3>
                      <p className="text-white/90 text-sm text-center mt-1">
                        View Program Details →
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Programs;