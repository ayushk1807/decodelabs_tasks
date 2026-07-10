let users = [
    {
        id: 1,
        name: "Ayush",
        email: "ayush@example.com"
    }
];

const getUsers = (req, res) => {
    res.status(200).json(users);
};

const createUser = (req, res) => {

    const { name, email } = req.body;

    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);

    res.status(201).json({
        message: "User Added Successfully",
        user: newUser
    });

};

module.exports = {
    getUsers,
    createUser
};