import {
  FaInstagram,
  FaRegCommentDots,
  FaSquareFacebook,
  FaSquareTwitter,
  FaSquareXTwitter,
  FaSquareBehance,
  FaSquareGithub,
  FaMeta,
} from "react-icons/fa6";

interface SocialIconProps {
  name: string;
}
export default function SocialIcon({ name }: SocialIconProps) {
  let media = name.toLocaleLowerCase() as keyof typeof icons;
  const icons = {
    instagram: <FaInstagram />,
    behance: <FaSquareBehance />,
    github: <FaSquareGithub />,
    twitter: <FaSquareTwitter />,
    xtwitter: <FaSquareXTwitter />,
    meta: <FaMeta />,
    facebook: <FaSquareFacebook />,
    default: <FaRegCommentDots />,
  };
  const icon = icons[media] !== undefined ? icons[media] : icons.default;
  return <>{icon}</>;
}
