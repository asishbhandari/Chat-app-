import { useContext, useEffect, useState } from "react";
import "../assets/chats.css";
import { ChatContext } from "../context/ChatProvider";
import { toast, Zoom } from "react-toastify";
import { Base_Url } from "../utils/constants";
import { getSender } from "../utils/chatConfig";
import PropTypes from "prop-types";
import GroupChatModal from "./GroupChatModal";

const Chats = ({ fetchAgain }) => {
  const [loggedUser, setLoggedUser] = useState();
  const { selectedChat, setSelectedChat, chats, setChats } =
    useContext(ChatContext);

  // console.log("Chats: ", chats);
  useEffect(() => {
    setLoggedUser(JSON.parse(localStorage.getItem("userInfo")));
    const fetchChats = async () => {
      try {
        const response = await fetch(`${Base_Url}/api/chat/chats`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        const data = await response.json();
        setChats(data?.data);
        // console.log(chats);
      } catch (error) {
        toast.error(error.message, { transition: Zoom });
      }
    };
    fetchChats();
  }, [fetchAgain]);

  // console.log("chats in side bar: ", chats);
  // console.log("selectedChat: ", selectedChat);

  return (
    <div className="chats">
      <div className="chat-top">
        <span>My Chats</span>
        <GroupChatModal>
          <span className="group-chat">New group Chat</span>
        </GroupChatModal>
        {/* <span className="group-chat">
          New group Chat <span style={{ fontWeight: "bold" }}>+</span>
        </span> */}
      </div>
      <div>
        {chats ? (
          <div style={{ overflowY: "scroll" }}>
            {chats.map((chat) => (
              <div
                key={chat._id}
                className="chat-item"
                style={{
                  backgroundColor: `${
                    selectedChat === chat ? "#38B2AC" : "#E8E8E8"
                  }`,
                  color: `${selectedChat === chat ? "white" : "black"}`,
                }}
                onClick={() => setSelectedChat(chat)}
              >
                <p>
                  {!chat.isGroupChat
                    ? getSender(loggedUser, chat.users)
                    : chat.chatName}
                </p>
                {chat.latestMessage && (
                  <p fontSize="xs">
                    <b>{chat?.latestMessage?.sender?.name} : </b>
                    {chat?.latestMessage?.message?.length > 50
                      ? chat?.latestMessage?.message?.substring(0, 51) + "..."
                      : chat?.latestMessage?.message}
                  </p>
                )}
                {/* <div className="chat-info">
                  <span>{chat?.users[0]?.username}</span>
                  <span>{chat?.latestMessage?.text}</span>
                </div>
                <span>{chat?.latestMessage?.createdAt}</span> */}
              </div>
            ))}
          </div>
        ) : (
          <div>No Chats found</div>
        )}
      </div>
    </div>
  );
};

Chats.propTypes = {
  fetchAgain: PropTypes.bool,
};
export default Chats;
