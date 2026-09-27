import { createContext, useEffect, useState } from "react";
import axiosInstance from "./services/axiosIntance";

export const FollowContext = createContext()

export const FollowProvider = ({ children }) => {
    const [follower, SetFollower] = useState(0)
    const [following, SetFollowing] = useState(0)
    const [sentRequests, setSentRequests] = useState([])     
    const [pendingRequests, setPendingRequests] = useState([]) 

    const getSentRequests = async () => {
        try {
            const response = await axiosInstance.get("/request/sent")
            const sentIds = response.data.map(user => user.user_id)
            setSentRequests(sentIds)
        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        getSentRequests()
    }, [])

    return (
        <FollowContext.Provider value={{
            follower, following,
            sentRequests, setSentRequests,
            pendingRequests, setPendingRequests,
            SetFollower, SetFollowing
        }}>
            {children}
        </FollowContext.Provider>
    )
}