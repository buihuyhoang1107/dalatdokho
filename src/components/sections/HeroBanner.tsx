"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-48 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-brand-200/50 blur-3xl" />
        <div className="absolute -bottom-56 right-[-120px] h-[560px] w-[560px] rounded-full bg-accent-200/40 blur-3xl" />
      </div>

      <Container className="relative grid gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">Tuyển chọn theo mùa</Badge>
            <Badge variant="neutral">Đóng gói quà tặng</Badge>
            <Badge variant="accent">Premium • Chỉn chu</Badge>
          </div>

          <h1 className="text-balance text-4xl font-extrabold tracking-[-0.04em] text-foreground sm:text-5xl lg:text-[56px] lg:leading-[1.05]">
            Đặc sản Đà Lạt
            <span className="text-brand-800"> tinh tế</span>, cho những lần tặng
            <span className="text-accent-700"> thật đáng nhớ</span>.
          </h1>
          <p className="max-w-xl text-pretty text-base leading-8 text-muted sm:text-lg">
            Trái cây sấy, mứt và trà thảo mộc được chọn theo tiêu chí “ngon vừa
            đủ — sạch vừa đủ — gói vừa đẹp”. Mua cho mình hoặc đặt set quà tặng
            lịch sự, sang gọn.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/products" size="lg">
              Khám phá bộ sưu tập
            </Button>
            <Button href="/about" size="lg" variant="secondary">
              Câu chuyện thương hiệu
            </Button>
          </div>

          <div className="grid gap-3 pt-2 sm:grid-cols-3">
            <div className="rounded-[var(--radius-lg)] bg-surface px-4 py-3 ring-1 ring-border">
              <div className="text-sm font-extrabold tracking-[-0.02em] text-foreground">
                Gói quà tinh tế
              </div>
              <div className="text-xs leading-6 text-muted">
                Hộp tối giản, màu sắc Đà Lạt.
              </div>
            </div>
            <div className="rounded-[var(--radius-lg)] bg-surface px-4 py-3 ring-1 ring-border">
              <div className="text-sm font-extrabold tracking-[-0.02em] text-foreground">
                Chọn lọc kỹ
              </div>
              <div className="text-xs leading-6 text-muted">
                Ưu tiên hương vị tự nhiên.
              </div>
            </div>
            <div className="rounded-[var(--radius-lg)] bg-surface px-4 py-3 ring-1 ring-border">
              <div className="text-sm font-extrabold tracking-[-0.02em] text-foreground">
                Tư vấn nhanh
              </div>
              <div className="text-xs leading-6 text-muted">
                Gợi ý set quà theo ngân sách.
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[var(--radius-xl)] bg-surface shadow-[var(--shadow-lg)] ring-1 ring-border">
            <Image
              src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1800&q=80"
              alt="Hộp quà đặc sản Đà Lạt tinh tế"
              width={1800}
              height={1200}
              priority
              className="h-[420px] w-full object-cover sm:h-[520px]"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-black/5 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-[var(--radius-lg)] bg-background/75 p-4 backdrop-blur ring-1 ring-border">
              <div className="text-sm font-extrabold tracking-[-0.02em] text-foreground">
                Set quà “Tinh tế”
              </div>
              <div className="text-xs leading-6 text-muted">
                Trái cây sấy + trà thảo mộc — sang gọn, dễ tặng.
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute -left-8 -top-8 h-24 w-24 rounded-full bg-brand-300/30 blur-2xl" />
        </motion.div>
      </Container>
    </section>
  );
}

