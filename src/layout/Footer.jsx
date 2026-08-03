import { Globe, Mail, Send, Heart } from "lucide-react";

const socialLinks = [
  { icon: Globe, href: "https://github.com/Adarshanshu", label: "GitHub" },
  { icon: Mail, href: "adarshmpvm@gmail.com", label: "Email" },
  { icon: Send, href: "https://www.linkedin.com/in/adarsh-maurya-bb1b43309/", label: "linkdin" },
];

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <a href="#" className="text-xl font-bold tracking-tight">
              AM<span className="text-teal-500">.</span>
            </a>
            <p className="text-sm text-slate-400 mt-2">
              © {currentYear} Adarsh Maurya. All rights reserved.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 hover:text-gray-100 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="p-2 rounded-full glass hover:bg-teal-500/10 hover:text-teal-500 transition-all"
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};