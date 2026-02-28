import PropTypes from "prop-types";
// import { useContext } from "react";
// import { ChatContext } from "../context/ChatProvider";

const UserListItem = ({ user, handleFunction }) => {
  // const { user } = useContext(ChatContext);
  return (
    <div className="userListItem" onClick={handleFunction}>
      <img className="Avatar" name={user.name} src={user.pic} />
      <div>
        <p>{user.name}</p>
        <p fontSize="xs">
          <b>Email : </b>
          {user.email}
        </p>
      </div>
    </div>
  );
};

UserListItem.propTypes = {
  user: PropTypes.object,
  handleFunction: PropTypes.func,
};

export default UserListItem;
