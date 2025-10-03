import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const PostsDetails = () => {

    const post = useLoaderData()
    const navigate = useNavigate()
    return (
        <div>
            <p style={{border: '2px solid blue' , borderRadius: '8px', margin: '50px'}}>{post.body}</p>
            <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
    );
};

export default PostsDetails;