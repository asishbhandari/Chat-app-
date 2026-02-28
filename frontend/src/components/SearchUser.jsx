import { IoSearch } from "react-icons/io5";
const SearchUser = ({ handleOpenModal }) => {
  return (
    <div className="searchDiv" onClick={handleOpenModal}>
      <IoSearch style={{ color: "#0e2a4a" }} />
      Search User
    </div>
  );
};

export default SearchUser;
