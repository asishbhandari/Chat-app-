import { toast, Zoom } from "react-toastify";
import SearchUser from "../components/SearchUser";
import { Base_Url } from "../utils/constants";
import { FaBell } from "react-icons/fa";
import { useContext, useEffect, useState } from "react";
import { ChatContext } from "../context/ChatProvider";
import "../assets/topnav.css";
import { getSender } from "../utils/chatConfig";

const TopNav = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const {
    setSelectedChat,
    user,
    chats,
    setChats,
    notification,
    setNotification,
  } = useContext(ChatContext);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileOptions, setShowProfileOptions] = useState(false);
  const [loadingChat, setLoadingChat] = useState(false);

  // Open Modal
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  // Close Modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSearchTerm("");
    setSearchResults([]);
  };

  const handleBellClick = () => {
    setShowNotifications(!showNotifications);
    setShowProfileOptions(false);
  };

  // Handle User Image Click to Show/Hide Logout Button
  const handleUserImageClick = () => {
    setShowProfileOptions(!showProfileOptions);
    setShowNotifications(false);
  };

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userInfo");
    window.location.reload();
  };

  // Fetch Chats
  const fetchChats = async (recipientId) => {
    try {
      setLoadingChat(true);
      // console.log(recipientId);
      const response = await fetch(`${Base_Url}/api/chat/`, {
        method: "POST",
        body: JSON.stringify({ recipientId }),
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await response.json();
      // console.log(data);
      if (!chats?.find((c) => c._id === data?.data?._id))
        setChats([data?.data, ...chats]);
      setSelectedChat(data?.data);
      setLoadingChat(false);
      handleCloseModal();
    } catch (error) {
      toast.error(error.message, { transition: Zoom });
    }
  };

  const handleSearchChange = async (e) => {
    const term = e.target.value;
    setSearchTerm(term);
  };

  const fetchUsers = async () => {
    try {
      const response = await fetch(
        `${Base_Url}/api/user/allUsers?search=${searchTerm}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (!response.ok) {
        toast.error("Failed to fetch users", { transition: Zoom });
      }
      const data = await response.json();
      // console.log(data);
      setSearchResults(data);
    } catch (error) {
      toast.error(error.message, { transition: Zoom });
    }
  };

  useEffect(() => {
    const debounceTimeout = setTimeout(() => {
      if (searchTerm.trim()) {
        fetchUsers(searchTerm);
      } else {
        setSearchResults([]);
      }
    }, 700);

    return () => clearTimeout(debounceTimeout);
  }, [searchTerm]);

  return (
    <div className="topNav">
      <SearchUser handleOpenModal={handleOpenModal} />
      <div style={{ fontSize: "larger", fontWeight: "bold" }}>Chat App</div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <span className="notification">
          <FaBell
            style={{
              height: "30px",
              marginRight: "0.5rem",
              cursor: "pointer",
            }}
            onClick={handleBellClick}
          />
          <span className="notification-top">{notification?.length}</span>
        </span>
        {showNotifications && (
          <div className="notifications-dropdown">
            {!notification.length && "No New Messages"}
            {notification && (
              <ul>
                {notification.map((notify) => (
                  <li
                    key={notify._id}
                    onClick={() => {
                      setSelectedChat(notify.chat);
                      setNotification(notification.filter((n) => n !== notify));
                      setShowNotifications(false);
                    }}
                  >
                    {notify.chat.isGroupChat
                      ? `New Message in ${notify.chat.chatName}`
                      : `New Message from ${getSender(
                          user,
                          notify.chat.users
                        )}`}
                  </li>
                ))}
              </ul>
            )}
            {/* <ul>
              <li>New message from Alice</li>
              <li>Bob sent you a friend request</li>
              <li>Your profile was viewed 3 times</li>
            </ul> */}
          </div>
        )}
        <span className="image-div" onClick={handleUserImageClick}>
          <img src={user?.profilePhoto} alt="Profile" />
        </span>
        {showProfileOptions && (
          <div className="profile-options-dropdown">
            <button onClick={handleLogout}>Logout</button>
          </div>
        )}
      </div>
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="close-btn" onClick={handleCloseModal}>
              &times;
            </button>
            <h2>Search Users</h2>
            <input
              type="text"
              placeholder="Search for a user..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="search-input"
            />
            <div className="user-list">
              {searchResults?.length > 0 ? (
                searchResults?.map((user, index) => (
                  <div key={index} className="user-item">
                    <p onClick={() => fetchChats(user?._id)}>{user?.name}</p>
                  </div>
                ))
              ) : (
                <p>No matching users found.</p>
              )}
              {loadingChat && <span className="spinner"></span>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TopNav;
