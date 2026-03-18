import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="py-20 text-center">
      <div className="mx-auto max-w-xl space-y-4">
        <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-700">
          404
        </div>
        <h1 className="text-balance text-3xl font-extrabold tracking-[-0.04em] text-foreground sm:text-4xl">
          Trang bạn tìm không tồn tại
        </h1>
        <p className="text-sm leading-7 text-muted sm:text-base">
          Có thể đường dẫn đã thay đổi hoặc sản phẩm đã được cập nhật. Bạn có
          thể quay lại trang chủ hoặc khám phá danh sách sản phẩm.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/" variant="secondary">
            Về trang chủ
          </Button>
          <Button href="/products">Xem sản phẩm</Button>
        </div>
      </div>
    </Container>
  );
}

