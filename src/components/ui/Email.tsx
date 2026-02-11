import React from "react";

interface EmailProps {
  children?: string;
  // ce que on va pouvoir mettre === rien ou chaîne
  className?: string;
}
//il faut faire des tests!
function checkEmail(email: string): boolean {
  const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  return emailRegex.test(email);
}

export default function Email(props: EmailProps) {
  if (props.children === undefined || props.children == "") {
    return null;
  }
  if (checkEmail(props.children) == false) {
    console.error(props.children + "is not a valid address");
    return null; //on fait le choix de ne rien afficher si l'email n'est pas valide
  }
  return (
    <span className={`p-2 text-sm ${props.className}`}>{props.children}</span>
  );
}
