import { categories } from "@/data/products";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CategoryCard } from "@/components/shared/CategoryCard";
import { SectionReveal } from "@/components/shared/SectionReveal";

export function CategoryHighlights() {
  return (
    <section className="bg-background">
      <Container className="py-14">
        <SectionReveal>
          <SectionHeading
            eyebrow="Danh mục nổi bật"
            title="Chọn món phù hợp với người bạn muốn tặng"
            description="Mỗi danh mục là một “mood” khác nhau: ngọt bùi ấm áp, thanh mát thư giãn, hay set quà sang gọn."
          />
        </SectionReveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.slice(0, 6).map((c) => (
            <SectionReveal key={c.id}>
              <CategoryCard
                title={c.name}
                description={c.description}
                href={c.href}
              />
            </SectionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

