export default function HomePage() {
  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center bg-white px-6 text-center">
      <img
        src="/rebellion-logo.png"
        alt="Rebellion LLP"
        className="w-[240px] sm:w-[320px] md:w-[380px] h-auto object-contain select-none"
      />
      <p className="mt-6 text-sm sm:text-base font-medium tracking-[0.22em] uppercase text-[#2D2D2D]/70">
        Rebellion LLP
      </p>
    </section>
  );
}
