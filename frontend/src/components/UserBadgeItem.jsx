import { IoCloseCircle } from "react-icons/io5";
import PropTypes from "prop-types";

const UserBadgeItem = ({ user, handleFunction, admin }) => {
  return (
    <div className="userBadge">
      {user.name}
      {admin?._id === user?._id && <span> (Admin)</span>}
      <IoCloseCircle style={{ cursor: "pointer" }} onClick={handleFunction} />
    </div>
  );
};

UserBadgeItem.propTypes = {
  user: PropTypes.object,
  handleFunction: PropTypes.func,
  admin: PropTypes.object,
};

export default UserBadgeItem;
