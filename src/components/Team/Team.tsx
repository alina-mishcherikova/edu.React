import Card from "../ui/Card";

interface MemberProps {
  firstName: string;
  lastName: string;
  email: string;
  src: string;
  socials?: { name: string; url: string }[];
}
interface TeamProps {
  title: string;
  description: string;
  members: MemberProps[];
}
export default function Team(team: TeamProps) {
  return (
    <div className="team">
      <h3 className="team__title">{team.title}</h3>
      <h5 className="title__description">{team.description}</h5>
      <ul className="team__members">
        {team.members.map((member, index) => {
          return (
            <li className="team__member" key={index}>
              <Card {...member} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
