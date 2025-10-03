import React, { use } from 'react';

const Users2 = ({userPromise}) => {
    const users2 = use(userPromise)
    console.log(users2)
    return (
        <div>
            <h2>Yah! I'm user 2</h2>
        </div>
    );
};

export default Users2;