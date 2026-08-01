import { Link } from "react-router-dom";
import { Globe, Zap, Heart, Link2 } from "lucide-react";
import { useProfile } from "../../hooks/useProfile";

export function Footer() {
  const { profile } = useProfile();
  const year = new Date().getFullYear();

  const socials = [
    { icon: Globe, url: profile?.instagram, label: "Instagram" },
    { icon: Link2, url: profile?.linkedin, label: "LinkedIn" },
    { icon: Globe, url: profile?.github, label: "GitHub" },
    { icon: Globe, url: profile?.website, label: "Website" },
  ].filter((s) => s.url);

  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-medium text-white/60">
              {profile?.name || "Portfólio"}
            </span>
          </div>

          {/* Nav links */}
          <div className="flex items-center gap-6 text-sm text-white/40">
            <Link to="/" className="hover:text-white/70 transition-colors">
              Início
            </Link>
            <Link to="/sobre" className="hover:text-white/70 transition-colors">
              Sobre
            </Link>
            <Link
              to="/projetos"
              className="hover:text-white/70 transition-colors"
            >
              Projetos
            </Link>
            <Link
              to="/contato"
              className="hover:text-white/70 transition-colors"
            >
              Contato
            </Link>
          </div>

          {/* Socials */}
          {socials.length > 0 && (
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg text-white/30 hover:text-white/70 hover:bg-white/5 transition-all"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-white/25">
          © {year} {profile?.name || "Designer"}. Feito com{" "}
          <Heart className="w-3 h-3 inline text-pink-500" /> no Brasil.
        </div>
      </div>
    </footer>
  );
}
