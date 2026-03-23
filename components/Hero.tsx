import Image from "next/image";
import { isRestaurantOpen } from "@/lib/whatsapp";

export default function Hero() {
  const open = isRestaurantOpen();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-brand-bg"
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 60% 50%, #F97316 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle, #F97316 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 pt-32 grid lg:grid-cols-2 gap-16 items-center w-full">
        <div className="space-y-8 animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-brand-surface border border-brand-border rounded-full px-4 py-1.5">
            <span
              className={`w-2 h-2 rounded-full ${open ? "bg-green-400" : "bg-red-400"}`}
            />
            <span className="font-body text-xs text-brand-muted">
              {open ? "Aberto agora • Seg–Dom, 18h–23h" : "Fechado • Abrimos às 18h"}
            </span>
          </div>

          <div className="space-y-4">
            <h1
              className="text-5xl lg:text-7xl text-brand-text leading-[1.1] font-bold"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Aprecie cada{" "}
              <span className="text-brand-accent">mordida,</span>
              <br />
              celebre cada sabor.
            </h1>

            <p className="font-body text-brand-muted text-lg max-w-md leading-relaxed">
              Hambúrgueres artesanais feitos com ingredientes frescos e muito
              amor. Rio de Janeiro — RJ.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href="#cardapio"
              className="group inline-flex items-center gap-3 bg-brand-accent hover:bg-brand-accent-dark text-white font-body font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              Ver cardápio
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="group-hover:translate-x-1 transition-transform"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#sobre"
              className="font-body text-brand-muted hover:text-brand-text transition-colors text-sm underline underline-offset-4"
            >
              Conheça nossa história
            </a>
          </div>

        </div>

        <div
          className="relative flex items-center justify-center animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="absolute inset-0 rounded-full bg-brand-accent/20 blur-3xl scale-75" />

          <div className="relative w-full max-w-lg animate-float">
            <Image
              src="/images/home.png"
              alt="Hambúrguer Seu Burguer"
              width={600}
              height={600}
              className="w-full h-auto object-contain drop-shadow-2xl"
              priority
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-40">
        <span className="font-body text-xs text-brand-muted tracking-widest uppercase">Scroll</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand-muted">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
