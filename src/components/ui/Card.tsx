import SocialMedia from "../SocialMedia/SocialMedia";
import Avatar from "./Avatar";
import Email from "./Email";
import Name from "./Name";

interface CardProps {
  firstName: string;
  lastName: string;
  email: string;
  src: string;
  socials?: { name: string; url: string }[];
}
export default function Team({
  firstName,
  lastName,
  src,
  email,
  socials,
}: CardProps) {
  return (
    <article className="flex flex-col items-center gap-2 rounded-lg bg-white shadow-md m-0 mb-10 w-80 h-auto pb-4">
      <Avatar firstName={firstName} lastName={lastName} src={src} />
      <Name firstName={firstName} lastName={lastName} />
      <Email>{email}</Email>
      <SocialMedia socials={socials} className="mt-2" />
    </article>
  );
}
