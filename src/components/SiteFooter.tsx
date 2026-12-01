import Image from "next/image";
import { logo, site } from "@/content/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="brand">
          <Image src={logo.src} width={logo.width} height={logo.height} alt="" className="brand-logo" />
          <span>{site.name}</span>
        </div>
        <p className="copyright">
          © {site.year} {site.name}
        </p>
      </div>
    </footer>
  );
}
