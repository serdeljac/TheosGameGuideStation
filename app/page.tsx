import GameBrowser from '@/components/GameBrowser'

export default function Home() {
  return (
    <div className="px-4 py-8 sm:py-12">
      <h1 className="mb-8 text-center text-4xl font-extrabold sm:text-6xl">
        <span className="bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_var(--neon-purple)]">
          {`Theo's GameGuide Station`}
        </span>
      </h1>

      <GameBrowser />
    </div>
  );
}
