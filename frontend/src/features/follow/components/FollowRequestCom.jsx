import "../styles/follow-user-comp.scss"
const FollowRequestCom = ({req}) => {  
  return (
   
      <div className="follow-req-user">
      <img src={req.profile_image}/>
      <h2>{req.user_name}</h2>
      <button className="accept-btn">accept</button>
      <button className="reject-btn">reject</button>
    </div>

  )
}

export default FollowRequestCom