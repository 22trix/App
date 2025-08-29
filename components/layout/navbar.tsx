
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="px-4 lg:px-6 h-14 flex items-center border-b">
      <Link
        href="/"
        className="flex items-center justify-center font-bold"
        prefetch={false}
      >
        <span className="">Alx-Polly</span>
      </Link>
      <nav className="ml-auto flex gap-4 sm:gap-6">
        <Link
          href="/polls"
          className={buttonVariants({ variant: "ghost" })}
          prefetch={false}
        >
          My Polls
        </Link>
        <Link
          href="/polls/create"
          className={buttonVariants({ variant: "ghost" })}
          prefetch={false}
        >
          Create Poll
        </Link>
      </nav>
    </header>
  );
}

