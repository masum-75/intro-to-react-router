import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const PostDetails = () => {
    const post =useLoaderData();
    const navigate =useNavigate()
    return (
        <div style={{border:'2px solid green', borderRadius:'10px', margin:'20px', padding:'20px'}}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <button onClick={()=>navigate(-1)}>Go back</button>
        </div>
    );
};

export default PostDetails;