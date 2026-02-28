import PropTypes from "prop-types";
import { useState } from "react";
import { FaEye } from "react-icons/fa";

const ProfileModal = ({ user, children }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModalOpen = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  return (
    <>
      {children ? (
        <span onClick={handleModalOpen}>{children}</span>
      ) : (
        <FaEye style={{ cursor: "pointer" }} onClick={handleModalOpen} />
      )}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="close-btn" onClick={handleCloseModal}>
              &times;
            </button>
            <h2>{user.name}</h2>
            <img className="Avatar" src={user?.profilePhoto} alt={user?.name} />
            <p>{user?.email}</p>
          </div>
        </div>
      )}
    </>
  );
};

ProfileModal.propTypes = {
  user: PropTypes.object,
  children: PropTypes.node,
};

export default ProfileModal;
