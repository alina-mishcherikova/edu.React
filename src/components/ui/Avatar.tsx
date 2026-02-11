import React from "react";
interface AvatarProps {
  firstName: string;
  lastName: string;
  src: string; //on est obliger de mettre
}
export default function Avatar<Props>(props: AvatarProps) {
  return (
    <img
      className="w-full h-36 object-cover rounded-t-lg"
      src={props.src}
      alt={props.firstName + " " + props.lastName}
    />
  );
}
