import { Header } from "@/components/sections/header";
import { Footer } from "@/components/sections/contact";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto flex min-h-[65vh] max-w-180 flex-col justify-center px-6 py-16">
        <p className="font-mono text-sm text-accent">404 · Page not found</p>
        <h1 className="mt-3 font-display text-[clamp(64px,12vw,96px)] font-normal leading-none">
          Lost your way?
        </h1>
        <p className="mt-5 max-w-140 text-base leading-relaxed text-foreground/85">
          The page you’re looking for may have moved or no longer exists.
        </p>
        <a
          href="/"
          className="mt-7 inline-flex min-h-11 w-fit items-center border border-border px-4 font-mono text-sm text-primary underline-offset-4 transition-colors hover:border-primary hover:underline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
        >
          Back to home
        </a>
      </main>
      <Footer />
    </>
  );
}
