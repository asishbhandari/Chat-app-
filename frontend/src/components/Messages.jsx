import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { ChatContext } from "../context/ChatProvider";
import "../assets/messages.css";
import ChatBox from "./ChatBox";
import { toast, Zoom } from "react-toastify";
import { Base_Url, Socket_Url } from "../utils/constants";
import PropTypes from "prop-types";
import { getSender, getSenderFull } from "../utils/chatConfig";
import ProfileModal from "./profileModal";
import UpdateGroupChatModal from "./UpdateGroupChatModal";

const Messages = ({ fetchAgain, setFetchAgain }) => {
  let socket = useRef(null);
  let selectedChatCompare = useRef(null);
  const { user, selectedChat, notification, setNotification } =
    useContext(ChatContext);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newMessage, setNewMessage] = useState("");
  const [socketConnected, setSocketConnected] = useState(false);
  const [typing, setTyping] = useState(false);

  const fetchMessages = async () => {
    if (!selectedChat) return;
    try {
      setLoading(true);
      const response = await fetch(
        `${Base_Url}/api/message/${selectedChat._id}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      const data = await response.json();
      setMessages(data);
      setLoading(false);
    } catch (error) {
      toast.error(error.message, { transition: Zoom });
    }
  };

  const sendMessage = async (e) => {
    if (e.key === "Enter" && newMessage) {
      try {
        const response = await fetch(`${Base_Url}/api/message`, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            content: newMessage,
            chatId: selectedChat._id,
          }),
        });
        const data = await response.json();
        socket.current?.send(JSON.stringify({ action: "newMessage", data }));
        setMessages([...messages, data]);
        setNewMessage("");
      } catch (error) {
        toast.error(error.messages, { transition: Zoom });
      }
    }
  };

  const typingHandler = (e) => {
    setNewMessage(e.target.value);

    if (!socketConnected) return;

    if (!typing) {
      setTyping(true);
    }
    let lastTypingTime = new Date().getTime();
    var timerLength = 3000;
    setTimeout(() => {
      var timeNow = new Date().getTime();
      var timeDiff = timeNow - lastTypingTime;
      if (timeDiff >= timerLength && typing) {
        setTyping(false);
      }
    }, timerLength);
  };

  const onSocketConnect = useCallback(() => {
    setSocketConnected(true);
    socket.current?.send(JSON.stringify({ action: "setupConnection", user }));
  }, [user]);

  const onSocketDisconnect = useCallback(() => {
    setSocketConnected(false);
  }, []);

  const onSocketMessage = useCallback((dataStr) => {
    const newMessageReceived = JSON.parse(dataStr);
    if (
      !selectedChatCompare?.current ||
      selectedChatCompare?.current?._id !== newMessageReceived?.chat?._id
    ) {
      if (!notification.includes(newMessageReceived)) {
        setNotification([newMessageReceived, ...notification]);
        setFetchAgain(!fetchAgain);
        console.log("inside double if");
      }
      console.log("inside single if");
    } else {
      setMessages([...messages, newMessageReceived]);
      console.log("inside else");
    }
  }, []);

  const startSocketConnection = useCallback(() => {
    if (socket.current?.readyState !== WebSocket.OPEN) {
      socket.current = new WebSocket(Socket_Url);
      socket.current.addEventListener("open", onSocketConnect);
      socket.current.addEventListener("close", onSocketDisconnect);
      socket.current.addEventListener("message", (event) => {
        console.log("incoming message event: ", event);
        onSocketMessage(event.data);
      });
    }
  }, []);

  useEffect(() => {
    startSocketConnection();

    return () => {
      socket.current?.close();
    };
  }, [startSocketConnection]);

  useEffect(() => {
    fetchMessages();

    selectedChatCompare.current = selectedChat;
    // eslint-disable-next-line
  }, [selectedChat]);

  return (
    <div className="messages">
      {selectedChat ? (
        <>
          <div className="message-top">
            {messages &&
              (!selectedChat.isGroupChat ? (
                <>
                  {getSender(user, selectedChat.users)}
                  <ProfileModal
                    user={getSenderFull(user, selectedChat.users)}
                  />
                </>
              ) : (
                <>
                  {selectedChat.chatName.toUpperCase()}
                  <UpdateGroupChatModal
                    fetchMessages={fetchMessages}
                    fetchAgain={fetchAgain}
                    setFetchAgain={setFetchAgain}
                  />
                </>
              ))}
          </div>
          <div style={{ flexGrow: "1" }}>
            {loading ? (
              <div className="spinner"></div>
            ) : (
              <ChatBox messages={messages} />
            )}
          </div>
          <div>
            {/* typing logic */}
            <input
              type="text"
              name="messageBox"
              id="messageBox"
              placeholder="Enter a message"
              value={newMessage}
              onChange={typingHandler}
              onKeyDown={sendMessage}
            />
          </div>
        </>
      ) : (
        <div
          style={{
            display: "flex",
            height: "100%",
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          No chats Selected
        </div>
      )}
    </div>
  );
};

Messages.propTypes = {
  fetchAgain: PropTypes.bool,
  setFetchAgain: PropTypes.func,
};
export default Messages;
