import { useState } from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { SideMenu } from "./SideMenu";

interface LayoutProps {
  children: React.ReactNode;
  /** Pass true to hide footer (e.g. full-page modals) */
  hideFooter?: boolean;
}

export function Layout({ children, hideFooter = false }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar onMenuOpen={() => setMenuOpen(true)} />
      <SideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className="flex-1 bg-background">{children}</main>
      {!hideFooter && <Footer />}
    </div>
  );
}
