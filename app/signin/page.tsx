import Link from "next/link";

export default function SignIn() {
  return (
    <main className="flex h-screen w-screen flex-col overflow-hidden bg-[#092038] text-white">
      <div className="flex flex-1 flex-col overflow-auto px-6 py-5 sm:px-8 lg:px-10">
        <header className="flex flex-col gap-3 border-b border-white/20 pb-3 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-[#c7d7f2]">De Bibliotheek</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-[1.7rem]">Bibliotheek</h1>
          </div>

          <nav aria-label="Hoofdnavigatie">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] leading-none text-[#e5efff] sm:text-xs">
              <li><a href="/" className="transition-colors hover:text-[#c5d9ff]">Home</a></li>
              <li><a href="/boeken" className="transition-colors hover:text-[#c5d9ff]">Boeken</a></li>
              <li><a href="/lening" className="transition-colors hover:text-[#c5d9ff]">Mijn leningen</a></li>
              <li><a href="/signin" className="transition-colors hover:text-[#c5d9ff]">Sign in</a></li>
              <li><a href="/login" className="transition-colors hover:text-[#c5d9ff]">Log in</a></li>
            </ul>
          </nav>
        </header>

        <div className="h-0.75 w-full bg-linear-to-r from-[#3b82f6] via-[#93c5fd] to-[#60a5fa] mb-8" />

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-md rounded-xl bg-[#0f3050] p-8 shadow-lg border-2 border-white/15">
            <h1 className="mb-6 text-center text-3xl font-bold text-white">
              Account Aanmaken
            </h1>

            <form className="space-y-4">
              <div>
                <label className="mb-1 block text-sm text-[#e5efff]">
                  Naam
                </label>

                <input
                  type="text"
                  placeholder="Jouw naam"
                  className="w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white placeholder:text-[#6e86ad]"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm text-[#e5efff]">
                  E-mail
                </label>

                <input
                  type="email"
                  placeholder="naam@mail.nl"
                  className="w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white placeholder:text-[#6e86ad]"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm text-[#e5efff]">
                  Wachtwoord
                </label>

                <input
                  type="password"
                  placeholder="********"
                  className="w-full rounded-lg border border-white/20 bg-[#0b1a2e] p-3 text-white placeholder:text-[#6e86ad]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#3b82f6] p-3 text-white hover:bg-[#2563eb] transition-colors font-medium"
              >
                Account Aanmaken
              </button>
            </form>

            <p className="mt-4 text-center text-sm text-[#bfdbfe]">
              Al een account?{" "}
              <Link href="/login" className="font-bold text-[#93c5fd] hover:text-white transition-colors">
                Inloggen
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}