import apiRequest from "./api"
import { defer } from "react-router-dom";

export const singlePageLoader = async({ request, params }) => {
    try {
        const res = await apiRequest("/posts/" + params.id);
        if (res.data) {
            return res.data;
        } else {
            return null; 
        }
    } catch (error) {
        console.error("Failed to load single page data:", error);
        return null; 
    }
}

export const listPageLoader = async({ request, params }) => {
    try {
        const query = request.url.split("?")[1];
        const postPromise =  apiRequest("/posts?" + query);

            return defer(
                {
                    postResponse : postPromise,
                }
            );

    } catch (error) {
        console.error("Failed to load list page data:", error);
        return null;
    }
}

export const profilePageLoader = async() => {
    const postPromise = apiRequest("users/profilePosts")
    return defer({
        postResponse:postPromise,
    })
}