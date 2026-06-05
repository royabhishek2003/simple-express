const mongoose = require('mongoose');
const express= require('express');
const app= express();

// Middleware
app.use(express.json());

// User Schema and Model
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const User = mongoose.model('User', userSchema);

app.get('/',(req,res)=>{
    res.send('Hello World!');
});

app.get('/exit',(req,res)=>{
    res.send("Goodbye server is shutting down");
    process.exit();
})

app.post('/createuser',(req,res)=>{
    const {name, email, age}= req.body;
    const user= new User({name,email,age});
    user.save().then(()=>{
        res.status(201).json({
            "message": "User created successfully",
            "user": user
        });
    })
    .catch((err)=>{
        res.status(500).send('Error creating user');
    });
});


app.get('/users/:id',(req,res)=>{
    User.findById(req.params.id).then((user)=>{
        if(!user){
            return res.status(404).send('User not found');
        }
        res.json(user);
    })
    .catch((err)=>{
        res.status(500).send('Error fetching user');
    });
});

const os = require('os');

app.get('/users', async (req,res)=>{
    const users = await User.find();

    res.json({
        pod: os.hostname(),
        count: users.length,
        users
    });
});


const startServer = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/myapp');
        console.log('Connected to MongoDB');

        app.listen(3000, () => {
            console.log('Server is running on port 3000');
        });

    } catch (err) {
        console.log('Mongo not ready. Retrying in 5 seconds...');
        setTimeout(startServer, 5000);
    }
};

startServer();
