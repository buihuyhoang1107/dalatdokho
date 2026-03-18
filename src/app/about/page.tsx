import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { createMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/config/site";
import { SectionReveal } from "@/components/shared/SectionReveal";

export const metadata: Metadata = createMetadata({
  title: "Giới thiệu | Đặc Sản Nhà Đà Lạt",
  description:
    "Câu chuyện thương hiệu, triết lý chọn đặc sản và cam kết chất lượng. Tôn trọng hương vị tự nhiên, đóng gói chỉn chu như một món quà.",
  path: "/about",
});

export default function AboutPage() {
  const crumbs = [
    { label: "Trang chủ", href: "/" },
    { label: "Giới thiệu", href: "/about" },
  ];

  const breadcrumbLd = breadcrumbSchema(
    crumbs.map((c) => ({ name: c.label, url: `${siteConfig.url}${c.href}` }))
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <Container className="py-10">
        <Breadcrumb items={crumbs} />

        <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionReveal>
            <div className="space-y-6">
              <SectionHeading
                eyebrow="Về chúng tôi"
                title="Đặc sản không chỉ để ăn — mà để tặng cho đúng"
                description="Đặc Sản Nhà Đà Lạt được xây dựng từ một câu hỏi đơn giản: “Làm sao để chọn quà đặc sản vừa ngon, vừa lịch sự, vừa đáng tin?”. Chúng tôi bắt đầu bằng việc chọn ít sản phẩm, nhưng đưa tiêu chuẩn trải nghiệm lên cao: thông tin rõ ràng, cảm giác premium, và sự tử tế trong từng chi tiết."
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-[var(--radius-xl)] bg-surface p-5 ring-1 ring-border">
                  <div className="text-sm font-extrabold text-foreground">
                    Triết lý chọn đặc sản
                  </div>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    Ưu tiên hương vị tự nhiên, “ăn là nhớ”, không gắt, không
                    nặng mùi. Ít lựa chọn nhưng dễ quyết.
                  </p>
                </div>
                <div className="rounded-[var(--radius-xl)] bg-surface p-5 ring-1 ring-border">
                  <div className="text-sm font-extrabold text-foreground">
                    Cam kết chất lượng
                  </div>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    Minh bạch thành phần, nguồn gốc, hướng dẫn bảo quản; đóng gói
                    chỉn chu để bạn tặng ai cũng tự tin.
                  </p>
                </div>
              </div>

              <div className="rounded-[var(--radius-xl)] bg-background p-6 ring-1 ring-border">
                <div className="text-sm font-extrabold text-foreground">
                  Vì sao là Đà Lạt?
                </div>
                <p className="mt-2 text-sm leading-7 text-muted">
                  Đà Lạt có khí hậu, nông sản và một “nhịp sống” rất riêng. Với
                  chúng tôi, tinh thần Đà Lạt là sự dịu dàng, sạch sẽ, và cảm
                  giác được chăm chút — đó cũng là trải nghiệm mà website này
                  muốn tái hiện.
                </p>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="relative overflow-hidden rounded-[var(--radius-xl)] bg-surface shadow-[var(--shadow-lg)] ring-1 ring-border">
              <Image
                src="https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=1800&q=80"
                alt="Đà Lạt và đặc sản chọn lọc"
                width={1800}
                height={1200}
                className="h-[520px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/35 via-black/10 to-transparent" />
            </div>
          </SectionReveal>
        </div>

        <div className="mt-14">
          <SectionReveal>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-[var(--radius-xl)] bg-surface p-6 ring-1 ring-border">
                <div className="text-sm font-extrabold text-foreground">
                  Ngon vừa đủ
                </div>
                <p className="mt-2 text-sm leading-7 text-muted">
                  Cân bằng vị để “ăn được nhiều”, hợp nhiều độ tuổi.
                </p>
              </div>
              <div className="rounded-[var(--radius-xl)] bg-surface p-6 ring-1 ring-border">
                <div className="text-sm font-extrabold text-foreground">
                  Gói đẹp vừa đủ
                </div>
                <p className="mt-2 text-sm leading-7 text-muted">
                  Tối giản sang gọn, không phô trương nhưng có “chất”.
                </p>
              </div>
              <div className="rounded-[var(--radius-xl)] bg-surface p-6 ring-1 ring-border">
                <div className="text-sm font-extrabold text-foreground">
                  Rõ ràng vừa đủ
                </div>
                <p className="mt-2 text-sm leading-7 text-muted">
                  Mô tả đủ sâu để bạn quyết định nhanh và tự tin.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </Container>
    </>
  );
}

