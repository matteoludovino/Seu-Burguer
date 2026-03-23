import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-bg border-t border-brand-border py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <Image src="/images/logo.png" alt="Seu Burguer" width={100} height={36} className="h-9 w-auto" />
        </div>

        <p className="font-body text-xs text-brand-muted text-center">
          Rio de Janeiro — RJ &nbsp;·&nbsp; Seg–Dom 18h–23h
        </p>

        <p className="font-body text-xs text-brand-muted">
          © {year} Seu Burguer. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
