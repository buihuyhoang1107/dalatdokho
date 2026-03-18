import { Container } from "@/components/ui/Container";

const items = [
  {
    title: "Đóng gói chỉn chu",
    desc: "Hộp/túi tối giản, lịch sự — hợp làm quà ngay.",
  },
  {
    title: "Tuyển chọn theo tiêu chí",
    desc: "Ưu tiên hương vị tự nhiên, cảm giác “ăn là nhớ”.",
  },
  {
    title: "Tư vấn set quà",
    desc: "Gợi ý theo dịp, ngân sách, sở thích người nhận.",
  },
  {
    title: "Minh bạch thông tin",
    desc: "Nguồn gốc, thành phần, bảo quản được trình bày rõ ràng.",
  },
] as const;

export function PolicyHighlights() {
  return (
    <section className="border-y border-border bg-surface">
      <Container className="py-12">
        <div className="grid gap-4 md:grid-cols-4">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-[var(--radius-lg)] bg-background p-5 shadow-[var(--shadow-sm)] ring-1 ring-border"
            >
              <div className="text-sm font-extrabold tracking-[-0.02em] text-foreground">
                {it.title}
              </div>
              <p className="mt-2 text-sm leading-7 text-muted">{it.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

