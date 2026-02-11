interface NameProps {
  firstName?: string;
  lastName?: string;
}
export default function Name({ firstName, lastName }: NameProps) {
  return (
    <div className="flex flex-row gap-2 font-bold text-2xl">
      <p>{firstName}</p>
      <p>{lastName}</p>
    </div>
  );
}
