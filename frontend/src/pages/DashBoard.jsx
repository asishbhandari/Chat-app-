import { useState } from "react";
import Chats from "../components/Chats";
import Messages from "../components/Messages";
import TopNav from "../components/TopNav";

const DashBoard = () => {
  const [fetchAgain, setFetchAgain] = useState(false);
  return (
    <div className="dashboard-container">
      <TopNav />
      <div className="main-content">
        <Chats fetchAgain={fetchAgain} />
        <Messages fetchAgain={fetchAgain} setFetchAgain={setFetchAgain} />
      </div>
    </div>
  );
};

export default DashBoard;
