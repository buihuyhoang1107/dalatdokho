import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

const footerNav = [
  {
    title: "Danh mục",
    links: [
      { href: "/products?category=banh-trang-chuoi", label: "Bánh tráng chuối" },
      { href: "/products?category=hong-say", label: "Hồng sấy" },
      { href: "/products?category=tra-thao-moc", label: "Trà thảo mộc" },
      { href: "/products?category=qua-tang", label: "Quà tặng" },
    ],
  },
  {
    title: "Hỗ trợ",
    links: [
      { href: "/contact", label: "Liên hệ" },
      { href: "/about", label: "Về chúng tôi" },
      { href: "/products", label: "Tất cả sản phẩm" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-4">
            <div className="text-base font-extrabold tracking-[-0.03em] text-foreground">
              {siteConfig.name}
            </div>
            <p className="max-w-md text-sm leading-7 text-muted">
              Đặc sản Đà Lạt chọn lọc theo tiêu chí: hương vị tự nhiên, đóng gói
              chỉn chu, tặng là tinh tế. (Nội dung demo, không phải cửa hàng
              thật.)
            </p>
            <div className="space-y-1 text-sm text-muted">
              <div>
                Hotline: <span className="font-semibold">{siteConfig.phone}</span>
              </div>
              <div>Email: {siteConfig.email}</div>
              <div>Địa chỉ: {siteConfig.address}</div>
            </div>
          </div>

          {footerNav.map((col) => (
            <div key={col.title} className="space-y-4">
              <div className="text-sm font-extrabold text-foreground">
                {col.title}
              </div>
              <ul className="space-y-2 text-sm text-muted">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link className="hover:text-foreground transition" href={l.href}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <div>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="hover:text-foreground transition" href={siteConfig.social.facebook}>
              Facebook
            </Link>
            <Link className="hover:text-foreground transition" href={siteConfig.social.instagram}>
              Instagram
            </Link>
            <Link className="hover:text-foreground transition" href={siteConfig.social.tiktok}>
              TikTok
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

