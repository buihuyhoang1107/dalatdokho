import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/shared/SectionReveal";

export function BrandStorySection() {
  return (
    <section className="bg-surface">
      <Container className="grid gap-10 py-14 lg:grid-cols-2 lg:items-center">
        <SectionReveal>
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Câu chuyện"
              title="Từ một chuyến đi, thành một tiêu chuẩn chọn quà"
              description="Chúng tôi không cố làm thật nhiều món. Chúng tôi cố làm đúng: chọn nguyên liệu có “hậu vị dễ nhớ”, đóng gói tối giản nhưng sang, và trình bày thông tin minh bạch để bạn tặng người thân một cách tự tin."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[var(--radius-xl)] bg-background p-5 ring-1 ring-border">
                <div className="text-sm font-extrabold tracking-[-0.02em] text-foreground">
                  Triết lý chọn lọc
                </div>
                <p className="mt-2 text-sm leading-7 text-muted">
                  “Ít mà tinh”. Vị ngon tự nhiên + cảm giác chỉn chu.
                </p>
              </div>
              <div className="rounded-[var(--radius-xl)] bg-background p-5 ring-1 ring-border">
                <div className="text-sm font-extrabold tracking-[-0.02em] text-foreground">
                  Trải nghiệm mua sắm
                </div>
                <p className="mt-2 text-sm leading-7 text-muted">
                  Tối giản thao tác, tập trung vào quyết định mua.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/about" variant="secondary">
                Xem thêm về chúng tôi
              </Button>
              <Button href="/products" variant="outline">
                Chọn quà ngay
              </Button>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal>
          <div className="relative overflow-hidden rounded-[var(--radius-xl)] bg-background shadow-[var(--shadow-lg)] ring-1 ring-border">
            <Image
              src="https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=1800&q=80"
              alt="Nông sản Đà Lạt và cảm giác premium"
              width={1800}
              height={1200}
              className="h-[420px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/35 via-black/10 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-[var(--radius-lg)] bg-background/80 p-4 backdrop-blur ring-1 ring-border">
              <div className="text-sm font-extrabold tracking-[-0.02em] text-foreground">
                Đà Lạt trong từng chi tiết
              </div>
              <div className="text-xs leading-6 text-muted">
                Màu sắc tự nhiên • Hương vị dịu • Trải nghiệm cao cấp
              </div>
            </div>
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}

