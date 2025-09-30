import React from 'react';
import { useLoaderData } from 'react-router';
import User from './User';
import UsersDetails from './UsersDetails';

const Users = () => {

    const Users = useLoaderData()
    console.log(Users)
    return (
        <div>
            <h2>This is users Page</h2>
            <div>
                {
                    Users.map(user => <User key={user.id} user={user}></User>)
                }
            </div>
        </div>
    );
};

export default Users;