import {users} from '../test-data/users.js';
export function getUser (username) {
    return users.find((user) => user.username === username);
}