import { useEffect } from "react"
import "../styles/follow-user.scss"
import useFollow from "../hooks/useFollow"
import FollowRequestCom from "./FollowRequestCom"

const FollowRequests = () => {
  const { handleGetFollowPendingRequest, pendingRequests } = useFollow()

  useEffect(() => {
    handleGetFollowPendingRequest()
  }, [])

  if(!pendingRequests||pendingRequests===0)return <h1>No follow request found</h1>
  return (
    <div className="follow-reqs">{pendingRequests.map(req=><FollowRequestCom key={req.id} req={req}  />)}</div>
  )
}

export default FollowRequests