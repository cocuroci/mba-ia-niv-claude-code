export default function Home() {
  const appName = process.env.NEXT_PUBLIC_APP_NAME;

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 bg-gradient-to-br from-fuchsia-600 via-orange-500 to-yellow-400 px-6 text-center text-white">
      <span className="rounded-full bg-white/20 px-4 py-1 text-sm font-medium backdrop-blur">
        {appName}
      </span>
      <h1 className="text-5xl font-extrabold tracking-tight drop-shadow-lg sm:text-7xl">
        Hello from Claude Code
      </h1>
    </main>
  );
}
