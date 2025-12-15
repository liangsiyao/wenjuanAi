import QuestionnaireList from "@/components/QuestionnaireList";

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-12">
      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-indigo-600 mb-4 tracking-tight">
          Wenjuan AI
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Create beautiful questionnaires in seconds. No cloud required.
        </p>
      </header>

      <QuestionnaireList />
    </main>
  );
}
