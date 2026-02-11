import Avatar from "./Avatar";
import Email from "./Email";
import Name from "./Name";

export default function Profile({
  firstName,
  lastName,
  email,
  src,
}: {
  firstName: string;
  lastName: string;
  email: string;
  src: string;
}) {
  return (
    <section className="flex flex-col items-center gap-2 rounded-lg bg-white shadow-md m-0 mb-10 w-80">
      <Avatar firstName={firstName} lastName={lastName} src={src} />
      <Name firstName={firstName} lastName={lastName} />
      <Email>{email}</Email>
    </section>
  );
}
