
function Card({ username, profession, skills, image }){

    return (
        <div className="card">
            <img src={image} alt="" />
            <h1>{username}</h1>
            <h2>Profession : {profession}</h2>
            <h3>Skills : {skills.join(", ")}</h3>
           <div>
             <button>View Details</button>
             </div>
        </div>
    )
}
export default Card;