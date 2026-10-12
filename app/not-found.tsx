import Link from "next/link";
import { LuHouse, LuArrowLeft } from "react-icons/lu";
import { Container } from "@/components/ui/container";
import { buttonStyles } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center justify-center py-20">
      <Container className="max-w-md text-center">
        <span className="font-mono text-5xl font-extrabold text-primary">
          404
        </span>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-foreground">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Unit atau halaman yang Anda cari tidak tersedia atau alamat URL telah
          dipindahkan.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className={buttonStyles({
              variant: "primary",
              size: "md",
            })}
          >
            <LuHouse className="size-4" />
            <span>Kembali ke Beranda</span>
          </Link>
          <Link
            href="/kamar"
            className={buttonStyles({
              variant: "outline",
              size: "md",
            })}
          >
            <LuArrowLeft className="size-4" />
            <span>Lihat Daftar Kamar</span>
          </Link>
        </div>
      </Container>
    </div>
  );
}
