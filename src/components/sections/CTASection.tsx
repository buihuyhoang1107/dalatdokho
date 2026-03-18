import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/shared/SectionReveal";

export function CTASection() {
  return (
    <section className="bg-background">
      <Container className="py-14">
        <SectionReveal>
          <div className="relative overflow-hidden rounded-[var(--radius-xl)] bg-gradient-to-br from-brand-800 via-brand-700 to-accent-800 px-7 py-10 text-white shadow-[var(--shadow-lg)]">
            <div className="pointer-events-none absolute -right-20 -top-24 h-[360px] w-[360px] rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -left-24 -bottom-28 h-[420px] w-[420px] rounded-full bg-white/10 blur-3xl" />

            <div className="relative grid gap-6 md:grid-cols-[1.4fr_0.6fr] md:items-center">
              <div className="space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-white/80">
                  Gợi ý quà nhanh
                </div>
                <div className="text-2xl font-extrabold tracking-[-0.03em] md:text-3xl">
                  Bạn cần set quà theo ngân sách?
                </div>
                <p className="max-w-xl text-sm leading-7 text-white/80">
                  Nhắn cho chúng tôi dịp tặng + ngân sách + khẩu vị người nhận,
                  chúng tôi sẽ gợi ý 2–3 set phù hợp, tinh tế và dễ tặng.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-stretch">
                <Button href="/contact" variant="secondary" size="lg">
                  Liên hệ tư vấn
                </Button>
                <Button href="/products" variant="ghost" size="lg" className="text-white ring-1 ring-white/20 hover:bg-white/10">
                  Xem sản phẩm
                </Button>
              </div>
            </div>
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}

