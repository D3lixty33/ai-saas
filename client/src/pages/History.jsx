import { useParams, Link } from "react-router-dom";

export default function History() {
  const { id } = useParams();

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-semibold tracking-tight">
        History {id && <span className="text-amber-700">/ #{id}</span>}
      </h1>
      {!id && (
        <ul className="mt-6 space-y-2">
          <li><Link to="/history/1" className="text-amber-700 hover:underline">Session #1</Link></li>
          <li><Link to="/history/2" className="text-amber-700 hover:underline">Session #2</Link></li>
        </ul>
      )}
    </div>
  );
}