import { useState } from "react";
import Team from "./components/Team/Team.tsx";

import "./App.css";

function App() {
  const marie = {
    firstName: "Marie",
    lastName: "Curie",
    email: "marie.curie@gmail.com",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Marie_Curie_c1920.jpg/960px-Marie_Curie_c1920.jpg",
    socials: [
      { name: "instagram", url: "https://instagram.com" },
      { name: "github", url: "https://github.com" },
      { name: "behance", url: "https://www.behance.net/" },
    ],
  };
  const tom = {
    firstName: "Tom",
    lastName: "Tim",
    email: "tom.tim@gmail.com",
    src: "https://images.unsplash.com/photo-1615109398623-88346a601842?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    socials: [
      { name: "instagram", url: "https://instagram.com" },
      { name: "meta", url: "https://github.com" },
    ],
  };
  const alain = {
    firstName: "Alain",
    lastName: "Delon",
    email: "alain.delon@gmail.com",
    src: "https://images.mubicdn.net/images/cast_member/786/cache-98-1660019725/image-w856.jpg",
    socials: [{ name: "default", url: "https://instagram.com" }],
  };
  const isaac = {
    firstName: "Isaac",
    lastName: "Newton",
    email: "isaac.newton@gmail.com",
    src: "https://upload.wikimedia.org/wikipedia/commons/3/39/GodfreyKneller-IsaacNewton-1689.jpg",
    socials: [{ name: "default", url: "https://instagram.com" }],
  };
  const william = {
    firstName: "William",
    lastName: "Shakespeare",
    email: "william.shakspeare@gmail.com",
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Shakespeare.jpg/250px-Shakespeare.jpg",
    socials: [{ name: "default", url: "https://instagram.com" }],
  };
  const volodymyr = {
    firstName: "Volodymyr",
    lastName: "Khavkin",
    email: "volodymyr.khavkin@gmail.com",
    src: "https://odessa-journal.com/public/storage/uploads/5937/5937.jpg",
    socials: [{ name: "default", url: "https://instagram.com" }],
  };
  const mykola = {
    firstName: "Mykola",
    lastName: "Leontovytch",
    email: "mykola.leontovytch@gmail.com",
    src: "https://static.euronews.com/articles/stories/08/92/71/76/808x1077_cmsv2_0c57dcb7-043d-5882-bf67-4323cc57e74b-8927176.jpg",
    socials: [{ name: "default", url: "https://instagram.com" }],
  };
  //main list
  let tmp = [marie, tom, alain, isaac, william, volodymyr, mykola];

  // function for 3 random people
  function getrandomPeople() {
    const select = [];
    for (let i = 0; i < 3; i++) {
      select.push(tmp[Math.floor(Math.random() * tmp.length)]);
    }
    return select;
  }

  //for save state of people
  const [people, SetPeople] = useState(getrandomPeople());
  //generete new people on click and save in state
  function handleClick() {
    SetPeople(getrandomPeople());
  }

  let ourTeam = {
    title: "Our team",
    description: "The best team ever",
    members: people,
  };

  return (
    <>
      <Team {...ourTeam}></Team>
      <button className="p-4 bg-blue-300" onClick={handleClick}>
        Refresh
      </button>
    </>
  );
}

/* ()=>{} ==function(){.....} */

export default App;
