import { useContext } from "react";
import { ChatContext } from "../context/ChatProvider";
import ScrollableFeed from "react-scrollable-feed";
import {
  isLastMessage,
  isSameSender,
  isSameSenderMargin,
  isSameUser,
} from "../utils/chatConfig";
import PropTypes from "prop-types";

const ChatBox = ({ messages }) => {
  const { user } = useContext(ChatContext);
  // console.log(messages);
  return (
    <ScrollableFeed>
      {messages &&
        messages.map((m, i) => (
          <div style={{ display: "flex" }} key={m._id}>
            {(isSameSender(messages, m, i, user._id) ||
              isLastMessage(messages, i, user._id)) && (
              <div label={m.sender.name}>
                <img
                  className="Avatar"
                  name={m.sender.name}
                  src={m.sender.profilePhoto}
                />
              </div>
            )}
            <span
              style={{
                backgroundColor: `${
                  m.sender._id === user._id ? "#BEE3F8" : "#B9F5D0"
                }`,
                marginLeft: isSameSenderMargin(messages, m, i, user._id),
                marginTop: isSameUser(messages, m, i, user._id) ? 3 : 10,
                borderRadius: "20px",
                padding: "5px 15px",
                maxWidth: "75%",
              }}
            >
              {m.message}
            </span>
          </div>
        ))}
    </ScrollableFeed>
  );
};
ChatBox.propTypes = {
  messages: PropTypes.array,
};
export default ChatBox;
