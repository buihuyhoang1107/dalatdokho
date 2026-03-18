import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { TopBar } from "@/components/layout/TopBar";
import { siteConfig } from "@/config/site";

const nav = [
  { href: "/products", label: "Sản phẩm" },
  { href: "/about", label: "Giới thiệu" },
  { href: "/contact", label: "Liên hệ" },
] as const;

function LogoMark() {
  return (
    <div className="flex items-center gap-2">
      <div className="grid h-9 w-9 place-items-center rounded-[var(--radius-md)] bg-brand-700 text-white shadow-[var(--shadow-sm)]">
        <span className="text-sm font-extrabold tracking-[-0.06em]">ĐN</span>
      </div>
      <div className="leading-tight">
        <div className="text-sm font-extrabold tracking-[-0.03em] text-foreground">
          {siteConfig.name}
        </div>
        <div className="text-xs text-muted">Đặc sản Đà Lạt cao cấp</div>
      </div>
    </div>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-background/75 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <TopBar />
      <div className="border-b border-border">
        <Container className="flex h-[72px] items-center justify-between gap-4 py-3">
          <Link href="/" aria-label={siteConfig.name}>
            <LogoMark />
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-foreground md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-muted hover:text-foreground transition"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden w-[360px] md:block">
            <Input
              placeholder="Tìm đặc sản… (demo)"
              aria-label="Tìm kiếm"
            />
          </div>

          <div className="flex items-center gap-2">
            <Button href="/products" variant="secondary" className="hidden sm:inline-flex">
              Khám phá
            </Button>
            <Button href="/contact">Tư vấn nhanh</Button>
          </div>
        </Container>
      </div>
    </header>
  );
}

