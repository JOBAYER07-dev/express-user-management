const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.port || 8000;
// middleware
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => { 
    res.send('Hello World!');
})

const user = [
  {    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com'
  },
  {    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com'
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob.johnson@example.com'
  }
]

app.get('/users', (req, res) => {
    res.send(user);
});

app.post('/users', (req, res) => {
  console.log('data in the request:', req.body);

  const newUser = req.body;
  newUser.id = user.length + 1;
  user.push(newUser);

  res.send({success: true,data: newUser, message: 'User added successfully'});
});

app.get('/product', (req, res) => {
    res.send('Hello Product!');
})





app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
