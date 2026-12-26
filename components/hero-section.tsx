export function HeroSection() {
  return (
    <header className="relative bg-primary text-primary-foreground text-center px-4 py-4 sm:py-6">
      <div className="absolute inset-0 bg-[url('/stunning-shanghai-bund-skyline-at-night-with-moder.jpg')] bg-cover bg-center opacity-20" />
      <div className="relative space-y-1">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">China Adventure</h1>
        <p>Shanghai, Beijing and Hangzhou</p>
        <p className="text-sm">Dec 25, 2025 – Jan 5, 2026</p>
      </div>
    </header>
  )
}
