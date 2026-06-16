function UserCard({user, onDelete}){
    return(
        <div className="card">
            <h3>{user.name}</h3>
            <h4>{user.email}</h4>
            <p>Company: {user.company}</p>
            <p>Role: {user.role}</p>
            <p>Country:{user.country}</p>
            <button onClick={()=> onDelete(user.id)}>Delete</button>
        </div>
    );
}

export default UserCard;