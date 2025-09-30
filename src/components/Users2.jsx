import React, { use } from 'react';

const Users2 = ({userPromise}) => {
    const Users2= use(userPromise)
    console.log('Users 2 suspense data load',Users2)
    return (
        <div>
            <h2>this is users2</h2>
            
        </div>
    );
};

export default Users2;