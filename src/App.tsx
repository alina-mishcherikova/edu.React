// import { useState } from "react";
import Profile from "./components/ui/Profile.tsx";
import "./App.css";

function App() {
  return (
    <div
      className="w-full flex flex-row flex-wrap justify-center gap-10 items-start
    "
    >
      <Profile
        firstName="Helena"
        lastName="Bublikova"
        email="helena.bublikova@etu.unilim.fr"
        src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      />
      <Profile
        firstName="Tom"
        lastName="Tim"
        email="tata.titi@etu.unilim.fr"
        src="https://images.unsplash.com/photo-1615109398623-88346a601842?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      />
      <Profile
        firstName="Tom"
        lastName="Tim"
        email="tata.titi@etu.unilim.fr"
        src="https://images.unsplash.com/photo-1615109398623-88346a601842?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      />
      <Profile
        firstName="Tom"
        lastName="Tim"
        email="tata.titi@etu.unilim.fr"
        src="https://images.unsplash.com/photo-1615109398623-88346a601842?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      />
    </div>
  );
}

/* ()=>{} ==function(){.....} */

export default App;
