import { createServer } from 'node:http'
import { MongoClient } from 'mongodb'

const url = 'mongodb://localhost:27017/'
const dbName = 'mydb' //make sure to change the db name to your db
const client = new MongoClient(url)

try {
  await client.connect()
  console.log('Successfully connected to database!')
} catch (err) {
  console.error('Error connecting to database:', err)
}

const server = createServer(async (req, res) => {
  //using async so await doesn't error
  const db = client.db(dbName)
  const users = db.collection('users') //collection from a db
  const usersList = await users.find().toArray() //how to get a doc from a user collection
  res.statusCode = 200
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(usersList)) //converts to json
})

const host = 'localhost'
const port = 3000
server.listen(port, host, () => {
  console.log(`Server listening on http://${host}:${port}`)
})
