export function FormError({ message }: { message: string | null }) {
  if (!message) return null;

  return (
    <p
      role="alert"
      className="rounded-xl border-2 border-cherry bg-white px-4 py-3 text-sm font-semibold text-cherry-dark"
    >
      {message}
    </p>
  );
}
