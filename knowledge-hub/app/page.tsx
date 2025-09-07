import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import Button from "@/components/ui/Button";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-4">
      <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl text-gray-900">
          Personal Knowledge Hub
        </h1>
        <p className="text-lg text-gray-600 max-w-xl">
          Save links, add notes, tag and search — all in your browser. No signup
          needed.
        </p>
        <div className="flex gap-4">
          <Link href="/dashboard">
            <Button variant="primary" className="text-lg">
              Open Dashboard
            </Button>
          </Link>
          <a
            href="https://github.com/your-username/knowledge-hub"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="secondary"
              className="flex items-center gap-2 text-lg"
            >
              <FaGithub size={20} />
              GitHub
            </Button>
          </a>
        </div>
      </section>
    </main>
  );
}
