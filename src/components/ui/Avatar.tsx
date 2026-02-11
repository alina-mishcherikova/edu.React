import React from "react";
interface AvatarProps {
  firstName: string;
  lastName: string;
  src: string; //on est obliger de mettre
}
export default function Avatar({ firstName, lastName, src }: AvatarProps) {
  const defaultAvatar =
    "https://static.vecteezy.com/system/resources/thumbnails/009/292/244/small/default-avatar-icon-of-social-media-user-vector.jpg";
  const avatarSrc = src || defaultAvatar;
  return (
    <img
      className="w-full h-56 object-cover rounded-t-lg object-center"
      src={avatarSrc}
      alt={firstName + " " + lastName}
    />
  );
}
