import {  BriefcaseBusiness, FolderGit, XIcon } from "lucide-react";

const socialLinks = [
  { icon: FolderGit, href: "#", label: "Code Repository" },
  { icon: BriefcaseBusiness, href: "#", label: "Professional Profile" },
  { icon: XIcon, href: "#", label: "Social Feed" },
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
              mon<span className="text-primary">.</span>
            </a>
            <p className="text-sm text-muted-foreground mt-2">
              © {currentYear} John Reimond Cabigting.
            </p>
          </div>

          {/* Social Links*/}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all"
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