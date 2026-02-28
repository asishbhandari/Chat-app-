import PropTypes from "prop-types";
import { useContext, useState } from "react";
import { ChatContext } from "../context/ChatProvider";
import { toast, Zoom } from "react-toastify";
import { Base_Url } from "../utils/constants";
import { FaEye } from "react-icons/fa";
import UserListItem from "./UserListItem";
import UserBadgeItem from "./UserBadgeItem";

const UpdateGroupChatModal = ({ fetchMessages, fetchAgain, setFetchAgain }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [groupChatName, setGroupChatName] = useState("");
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const { selectedChat, setSelectedChat, user } = useContext(ChatContext);

  const handleModalOpen = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSearch = async (query) => {
    setSearch(query);
    if (!query) {
      setSearchResult([]);
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(
        `${Base_Url}/api/user/allUsers?search=${search}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      const data = await response.json();

      setSearchResult(data);
    } catch (error) {
      toast.error(error.message, { transition: Zoom });
    } finally {
      setLoading(false);
    }
  };

  const handleRename = async () => {
    if (!groupChatName) return;

    try {
      //   setRenameLoading(true);

      const response = await fetch(`${Base_Url}/api/chat/rename`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          chatId: selectedChat._id,
          chatName: groupChatName,
        }),
      });
      const data = await response.json();
      setSelectedChat(data);
      setFetchAgain(!fetchAgain);
      //   setRenameLoading(false);
    } catch (error) {
      toast.error(error.message, { transition: Zoom });
      //   setRenameLoading(false);
    }
    setGroupChatName("");
  };

  const handleAddUser = async (user1) => {
    if (selectedChat.groupAdmin._id !== user._id) {
      toast.warn("Only Admin can add user", { transition: Zoom });
      return;
    }
    if (selectedChat.users.find((u) => u._id === user1._id)) {
      toast.warn("User Already added", { transition: Zoom });
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${Base_Url}/api/chat/groupadd`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          chatId: selectedChat._id,
          userId: user1._id,
        }),
      });
      const data = await response.json();
      setSelectedChat(data);
      setFetchAgain(!fetchAgain);
    } catch (error) {
      toast.error(error.message, { transition: Zoom });
    } finally {
      setLoading(false);
    }
    setGroupChatName("");
  };

  const handleRemove = async (user1) => {
    if (selectedChat?.groupAdmin._id !== user._id && user1._id !== user._id) {
      toast.warn("Only admins can remove someone!", { transition: Zoom });
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${Base_Url}/api/chat/groupremove`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          chatId: selectedChat._id,
          userId: user1._id,
        }),
      });

      const data = await response.json();
      user1._id === user._id ? setSelectedChat() : setSelectedChat(data);
      setFetchAgain(!fetchAgain);
      fetchMessages();
    } catch (error) {
      toast.error(error.message, { transition: Zoom });
    } finally {
      setLoading(false);
    }
    setGroupChatName("");
  };

  return (
    <>
      <FaEye style={{ cursor: "pointer" }} onClick={handleModalOpen} />
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="close-btn" onClick={handleCloseModal}>
              &times;
            </button>
            <h2>{selectedChat.chatName}</h2>
            <div>
              {selectedChat.users.map((u) => (
                <UserBadgeItem
                  key={u?._id}
                  user={u}
                  admin={selectedChat?.groupAdmin}
                  handleFunction={() => handleRemove(u)}
                />
              ))}
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.3rem",
                marginBottom: "0.5rem",
              }}
            >
              <input
                type="text"
                placeholder="Chat Name"
                value={groupChatName}
                onChange={(e) => setGroupChatName(e.target.value)}
              />
              <button onClick={handleRename}>Update</button>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.3rem",
                marginBottom: "0.5rem",
              }}
            >
              <input
                type="text"
                placeholder="Add User to group"
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
              />
              {loading ? (
                <div className="spinner"></div>
              ) : (
                searchResult?.map((user) => (
                  <UserListItem
                    key={user._id}
                    user={user}
                    handleFunction={() => handleAddUser(user)}
                  />
                ))
              )}
            </div>
            <button
              style={{ width: "100%" }}
              onClick={() => handleRemove(user)}
            >
              Leave Group
            </button>
          </div>
        </div>
      )}
    </>
  );
};

UpdateGroupChatModal.propTypes = {
  fetchMessages: PropTypes.func,
  fetchAgain: PropTypes.bool,
  setFetchAgain: PropTypes.func,
};
export default UpdateGroupChatModal;
