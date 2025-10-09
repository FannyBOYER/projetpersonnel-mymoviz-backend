const mongoose = require('mongoose');

const connectionString = process.env.MONGODB_URI;

try {
    await mongoose.connect(connectionString, {connectTimeoutMS: 2000});
    console.log('MongoDB Connected');
} catch (error) {
    console.log(error);
}

