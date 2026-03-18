import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { createMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/config/site";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { SectionReveal } from "@/components/shared/SectionReveal";

export const metadata: Metadata = createMetadata({
  title: "Liên hệ | Đặc Sản Nhà Đà Lạt",
  description:
    "Liên hệ tư vấn set quà đặc sản Đà Lạt: hotline, email, địa chỉ và form gửi yêu cầu. Chúng tôi gợi ý theo dịp và ngân sách.",
  path: "/contact",
});

export default function ContactPage() {
  const crumbs = [
    { label: "Trang chủ", href: "/" },
    { label: "Liên hệ", href: "/contact" },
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

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <SectionReveal>
            <div className="space-y-6">
              <SectionHeading
                eyebrow="Tư vấn nhanh"
                title="Cho chúng tôi 3 thông tin — chúng tôi gợi ý set quà phù hợp"
                description="Dịp tặng • Ngân sách • Khẩu vị người nhận. Bạn sẽ nhận được 2–3 lựa chọn sang gọn, dễ tặng."
              />

              <form
                className="rounded-[var(--radius-xl)] bg-surface p-6 ring-1 ring-border"
                action="#"
                method="post"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                      Họ và tên
                    </label>
                    <Input name="name" placeholder="Ví dụ: Minh Anh" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                      Số điện thoại
                    </label>
                    <Input
                      name="phone"
                      placeholder="Ví dụ: 09xx xxx xxx"
                      required
                    />
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                      Dịp tặng
                    </label>
                    <Input
                      name="occasion"
                      placeholder="Sinh nhật / đối tác / gia đình…"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                      Ngân sách
                    </label>
                    <Input
                      name="budget"
                      placeholder="Ví dụ: 300k – 500k"
                    />
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <label className="text-sm font-semibold text-foreground">
                    Ghi chú khẩu vị
                  </label>
                  <textarea
                    name="note"
                    placeholder="Ví dụ: thích ngọt thanh, không quá ngọt; thích trà…"
                    className="min-h-28 w-full rounded-[var(--radius-md)] bg-background px-3.5 py-3 text-sm text-foreground ring-1 ring-border transition placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand-400/60"
                  />
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-6 text-muted">
                    Form demo (chưa gửi dữ liệu). Khi nâng cấp, có thể nối API/CMS
                    hoặc CRM.
                  </p>
                  <Button type="submit" size="lg">
                    Gửi yêu cầu
                  </Button>
                </div>
              </form>
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="space-y-4">
              <div className="rounded-[var(--radius-xl)] bg-surface p-6 ring-1 ring-border">
                <div className="text-sm font-extrabold text-foreground">
                  Thông tin liên hệ
                </div>
                <div className="mt-3 space-y-2 text-sm leading-7 text-muted">
                  <div>
                    Hotline:{" "}
                    <span className="font-semibold text-foreground">
                      {siteConfig.phone}
                    </span>
                  </div>
                  <div>Email: {siteConfig.email}</div>
                  <div>Địa chỉ: {siteConfig.address}</div>
                </div>
              </div>

              <div className="rounded-[var(--radius-xl)] bg-background p-6 ring-1 ring-border">
                <div className="text-sm font-extrabold text-foreground">
                  Mạng xã hội
                </div>
                <div className="mt-3 grid gap-2">
                  <a
                    className="rounded-[var(--radius-md)] bg-surface px-4 py-3 text-sm font-semibold text-foreground ring-1 ring-border hover:bg-surface-2 transition"
                    href={siteConfig.social.facebook}
                  >
                    Facebook
                  </a>
                  <a
                    className="rounded-[var(--radius-md)] bg-surface px-4 py-3 text-sm font-semibold text-foreground ring-1 ring-border hover:bg-surface-2 transition"
                    href={siteConfig.social.instagram}
                  >
                    Instagram
                  </a>
                  <a
                    className="rounded-[var(--radius-md)] bg-surface px-4 py-3 text-sm font-semibold text-foreground ring-1 ring-border hover:bg-surface-2 transition"
                    href={siteConfig.social.tiktok}
                  >
                    TikTok
                  </a>
                </div>
              </div>

              <div className="rounded-[var(--radius-xl)] bg-gradient-to-br from-brand-50 to-accent-50 p-6 ring-1 ring-border">
                <div className="text-sm font-extrabold text-foreground">
                  Gợi ý nhanh
                </div>
                <p className="mt-2 text-sm leading-7 text-muted">
                  Nếu bạn cần gấp: hãy cho biết “ngân sách + người nhận + sở
                  thích”, chúng tôi sẽ ưu tiên món dễ tặng và đóng gói sang gọn.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </Container>
    </>
  );
}

