import { useContext } from "react";
import { FollowContext } from "../follow.context"
import { get_pending_follow_requests, sendFollowRequest } from "../services/follow.api";

const useFollow = () => {
    const context = useContext(FollowContext)
    const { sentRequests, setSentRequests, pendingRequests, setPendingRequests } = context

    const handleSendFollowRequest = async (following_id) => {
        try {
            const res = await sendFollowRequest(following_id)
            setSentRequests(pre => [...pre, following_id])
            return { success: true, data: res }
        } catch (err) {
            return { success: false, error: err }
        }
    }

    const handleGetFollowPendingRequest = async () => {
        try {
            const res = await get_pending_follow_requests()
            setPendingRequests(res)
            return { success: true, data: res }
        } catch (err) {
            return { success: false, error: err }
        }
    }

    return {
        sentRequests, pendingRequests,
        handleSendFollowRequest, handleGetFollowPendingRequest
    }
}

export default useFollow