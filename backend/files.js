import { writeFileSync, readFileSync } from 'node:fs' //json normally runs async

const users = [{ name: 'Adam Ondra', email: 'adam.ondra@climb.ing' }]
const usersJson = JSON.stringify(users)
writeFileSync('backend/users.json', usersJson) //creates a new file called users.json

const readUsersJson = readFileSync('backend/users.json') //how we read a file
const readUsers = JSON.parse(readUsersJson)
console.log(readUsers)
