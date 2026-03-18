import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

export function TopBar() {
  return (
    <div className="border-b border-border bg-surface">
      <Container className="flex h-10 items-center justify-between text-xs text-muted">
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline">
            Đà Lạt chọn lọc — đóng gói chỉn chu, quà tặng tinh tế
          </span>
          <span className="sm:hidden">Đà Lạt chọn lọc</span>
        </div>
        <div className="flex items-center gap-3">
          <Link className="hover:text-foreground transition" href="/contact">
            Hotline: <span className="font-semibold">{siteConfig.phone}</span>
          </Link>
        </div>
      </Container>
    </div>
  );
}

