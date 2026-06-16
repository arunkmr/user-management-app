import {useEffect, useState} from "react";

import "./App.css";

import {fetchUsers} from "./services/userService";

import UserList from "./components/UserList"
import SearchBar from "./components/SearchBar"

function App(){
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("")
  const [loading, setLoading] = useState(false);

  const getUsers = async () => {
    try{
      setLoading(true);
      const data = await fetchUsers();
      const Users = data.map((user) => ({
        id : user.id,
        name : `${user.firstName} ${user.lastName}`,
        email : `${user.email}`,
        company: user.company?.name,
        role:user.company?.title || "Employee",
        country:user.address?.country,
      }));
      setUsers(Users);
    }
    catch(error){
      console.log(error);
    }
    finally{
      setLoading(false);
    }
  };

  //api call
  useEffect(()=>{
    getUsers();
  },[])

  //refresh
  const handleRefresh = () => {
    getUsers();
  }

  //Adduser
  const handleAddUser = () => {
    const newUser = {
      id: Date.now(),
      name: "Arunkumar",
      email: "arun@gmail.com",
      company :"XXX Pvt. Ltd.",
      role : "React Developer",
      country : "India"
    }
    setUsers((prev) => [newUser, ...prev]);
  };

  //Deleteuser
  const handleDelete = (id) =>{
    const updateUsers = users.filter(
      (user) => user.id !== id
    );
    setUsers(updateUsers);
  };

  //searchfilter
  const filteredUsers = users.filter((user) =>{
    const value = search.toLowerCase();
    return(
      user.name.toLowerCase().includes(value)||
      user.email.toLowerCase().includes(value)||
      user.company.toLowerCase().includes(value)||
      user.role.toLowerCase().includes(value)||
      user.country.toLowerCase().includes(value)
    );
  });

  return(
    <div className="container">
      <h1 className="heading">User Management</h1>
      <SearchBar search={search} setSearch={setSearch} />
      <button onClick={handleRefresh} className="btn">Refresh</button>
      <button onClick={handleAddUser} className="btn">+ Add User</button>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <UserList users={filteredUsers} onDelete={handleDelete} />
      )}
    </div>
  );
}

export default App
