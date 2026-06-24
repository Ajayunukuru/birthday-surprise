import { useState } from "react";

import LockScreen from "./loading/LockScreen";
import Loading25 from "./loading/Loading25";
import BornPage from "./loading/BornPage";
import Loading50 from "./loading/Loading50";
import CakeCutting from "./loading/CakeCutting";
import Loading75 from "./loading/Loading75";
import Countdown from "./loading/Countdown";
import MainWebsite from "./pages/MainWebsite";

function App() {

  const [screen,setScreen] = useState("lock");

  return (
    <>
      {screen==="lock" &&
        <LockScreen next={()=>setScreen("loading25")}/>
      }

      {screen==="loading25" &&
        <Loading25 next={()=>setScreen("born")}/>
      }

      {screen==="born" &&
        <BornPage next={()=>setScreen("loading50")}/>
      }

      {screen==="loading50" &&
        <Loading50 next={()=>setScreen("cake")}/>
      }

      {screen==="cake" &&
        <CakeCutting next={()=>setScreen("loading75")}/>
      }

      {screen==="loading75" &&
        <Loading75 next={()=>setScreen("countdown")}/>
      }

      {screen==="countdown" &&
        <Countdown next={() => setScreen("main")} />
      }

      {screen==="main" &&
        <MainWebsite />
      }
    </>
  );
}

export default App;