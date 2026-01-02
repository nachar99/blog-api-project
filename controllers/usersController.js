// ### Step 3: Create Users Controller (`controllers/usersController.js`)

// **Strategy:** Follow the same one-at-a-time approach as with Posts Controller.

// **Implement these functions:**
// - [ ] `getAllUsers()` - Return all users
// - [ ] `getUserById()` - Find and return specific user
// - [ ] `createUser()` - Validate and add new user
// - [ ] `updateUser()` - Find and update existing user
// - [ ] `deleteUser()` - Find and remove user

// **User structure:**
// ```javascript
// {
//   id: number,
//   name: string,            // required, min 2 chars
//   email: string,           // required, valid email
//   role: string,            // optional: admin|author|reader (default: author)
//   createdAt: string
// }
// ```

// **Tip:** Copy sample data from `sample-data.js` in the module folder.

// **Test each function:** After implementing each controller function, test it in Postman before moving to the next.

// ---

let users = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "admin",
    createdAt: new Date("2024-01-10").toISOString(),
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    role: "author",
    createdAt: new Date("2024-01-12").toISOString(),
  },
  {
    id: 3,
    name: "Carol Davis",
    email: "carol@example.com",
    role: "author",
    createdAt: new Date("2024-01-14").toISOString(),
  },
];

const getAllUsers = (req, res) => {
  res.json({
    users: users,
    count: users.length,
  });
};

const getUserById = (req, res) => {
  const { id } = req.params;
  const user = users.find((user) => user.id === parseInt(id));

  if (!user) {
    return res.status(404).json({
      error: "User not found with the requested id",
      requestedID: id,
    });
  }

  res.json({
    requestedID: id,
    users: user,
  });
};
const createUser = (req, res) => {
  const { name, email, role } = req.body;
  if (!name || !email) {
    return res.status(404).json({
      error: "name, email are required",
      received: { name, email, role },
    });
  }

  if (name.length < 2) {
    return res.status(404).json({
      error: "name has to be minimum 2 characters",
      received: { name },
      nameCount: name.length,
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(404).json({
      error: "email is invalid",
      received: { email },
    });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
    role: role || "author",
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);

  res.status(201).json({
    message: "User created successfully",
    user: newUser,
  });
};
const updateUser = (req, res) => {
  const { id } = req.params;
  const targetIndex = users.findIndex((user) => user.id === parseInt(id));
  const { name, email, role } = req.body;

  if (targetIndex === -1) {
    return res.status(404).json({
      error: "user with this id wasn't found",
      requestedID: id,
    });
  }
  users[targetIndex] = {
    id,
    name: name || users[targetIndex].name,
    email: email || users[targetIndex].email,
    role: role || users[targetIndex].role,
  };

  res.status(201).json({
    message: "user updated successfully",
    user: users[targetIndex],
  });
};
const deleteUser = (req, res) => {
  const { id } = req.params;
  const targetIndex = users.findIndex((user) => user.id === parseInt(id));
  if (targetIndex === -1) {
    return res.status(404).json({
      error: "user with this id wasn't found",
      requestedID: id,
    });
  }

  const deletedUser = users.splice(targetIndex, 1)[0];

  res.status(201).json({
    message: "User successfully deleted",
    user: deletedUser,
  });
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
