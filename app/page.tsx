import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main>
      <Navbar />

      <section className="p-8">
        <h1 className="text-4xl font-bold">
          Derek Lin
        </h1>

        <p className="mt-4 text-lg">
          Business graduate and computer science student.
        </p>
      </section>
    </main>
  );
}