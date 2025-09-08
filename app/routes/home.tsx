import Navbar from "~/components/Navbar";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resume Ai" },
    { name: "description", content: "Smart Ai analyzer Assistent" },
  ];
}

export default function Home() {
  return (
    <main className="bg-[url('./images/bg-main.svg')] bg-cover">
      <Navbar />
      <section className="main-section">
        <div className="page-heading">
          <h1>Track Your Applications & Resume Ratings using AI</h1>
          <h2>Check Ai powered Feedback</h2>
        </div>
      </section>
    </main>
  );
}
