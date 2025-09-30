import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const UsersDetails = () => {
    const user = useLoaderData();

    const {userId} = useParams();
    console.log(userId)

    // const params = useParams();
    // console.log(params.userId)
    
    const {website, name} =user
    return (
        <div style={{border: '2px solid green', borderRadius:'10px', margin:'30px', padding: '20px'}}>
            <h3>User details here</h3>
            <p>{name}</p>
            <p>Website: {website}</p>
        </div>
    );
};

export default UsersDetails;
