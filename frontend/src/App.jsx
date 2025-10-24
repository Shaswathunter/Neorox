import React from "react";
import NeoroxSite from "./components/NeoroxSite";

function App() {
  const data = {
    social: {
      youtube: "https://www.youtube.com/@NeoroxLive",
      insta: "https://www.instagram.com/neorox_gaming",
      discord: "https://discord.gg/neorox",
    },
  };
  return <NeoroxSite data={data} />;
}

export default App;
