import PropTypes from "prop-types";
import { useContext, useState } from "react";
import { ChatContext } from "../context/ChatProvider";
import { toast, Zoom } from "react-toastify";
import UserBadgeItem from "./UserBadgeItem";
import UserListItem from "./UserListItem";
import { Base_Url } from "../utils/constants";

const GroupChatModal = ({ children }) => {
  const [groupChatName, setGroupChatName] = useState();
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const { chats, setChats } = useContext(ChatContext);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModalOpen = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSearch = async (query) => {
    setSearch(query);
    if (!query) {
      return;
    }
    // console.log("query: ", query, search);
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
      //   console.log("Query search data", data);
      setLoading(false);
      setSearchResult(data);
    } catch (error) {
      toast.error(error.message, { transition: Zoom });
    }
  };

  const handleDelete = (delUser) => {
    setSelectedUsers(selectedUsers.filter((sel) => sel._id !== delUser._id));
  };

  const handleGroup = (userToAdd) => {
    if (selectedUsers.includes(userToAdd)) {
      toast.warn("user already added", { transition: Zoom });
      return;
    }

    setSelectedUsers([...selectedUsers, userToAdd]);
  };

  const handleSubmit = async () => {
    if (!groupChatName || !selectedUsers) {
      toast.warn("Please fill all the fields", { transition: Zoom });
      return;
    }

    try {
      const response = await fetch(`${Base_Url}/api/chat/group`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          name: groupChatName,
          users: JSON.stringify(selectedUsers.map((u) => u._id)),
        }),
      });
      const data = await response.json();
      //   console.log("Create group chat response ", data);
      setChats([data, ...chats]);
      handleCloseModal();
      toast.success("New Group Chat Created!", { transition: Zoom });
    } catch (error) {
      toast.error(error.message, { transition: Zoom });
    }
  };

  return (
    <>
      <span onClick={handleModalOpen}>{children}</span>
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="close-btn" onClick={handleCloseModal}>
              &times;
            </button>
            <h2>Create Group Chat</h2>
            <input
              type="text"
              placeholder="Chat Name"
              onChange={(e) => setGroupChatName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Add Users eg: Asish, Zoro, Luffy"
              onChange={(e) => handleSearch(e?.target?.value)}
            />
            <div>
              {selectedUsers.map((u) => (
                <UserBadgeItem
                  key={u._id}
                  user={u}
                  handleFunction={() => handleDelete(u)}
                />
              ))}
            </div>
            {loading ? (
              <div>Loading...</div>
            ) : (
              searchResult
                ?.slice(0, 4)
                .map((user) => (
                  <UserListItem
                    key={user._id}
                    user={user}
                    handleFunction={() => handleGroup(user)}
                  />
                ))
            )}
            <button onClick={handleSubmit}>Create Chat</button>
          </div>
        </div>
      )}
    </>
  );
};

GroupChatModal.propTypes = {
  children: PropTypes.node,
};

export default GroupChatModal;
