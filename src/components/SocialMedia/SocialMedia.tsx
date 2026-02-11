import SocialIcon from "../ui/socialIcon";
import React from "react";

interface SocialMediaProps {
  socials?: { name: string; url: string }[];
  className?: string;
}
export default function SocialMedia({ socials, className }: SocialMediaProps) {
  if (socials == undefined || socials.length == 0) {
    return null;
  }
  //tri pour que les icones soient toujours dans le même ordre (alphabetique ici)
  socials.sort((a, b) => a.name.localeCompare(b.name));
  let liste = socials.map((s, index) => (
    <li key={index}>
      <a href={s.url}>
        <SocialIcon name={s.name} />
      </a>
    </li>
  ));
  if (liste.length == 0) {
    return null;
  } else {
    return <ul className={`flex space-x-2 ${className}`}>{liste}</ul>;
  }
}
