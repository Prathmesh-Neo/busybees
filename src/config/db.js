const mongoose = require('mongoose');

const ConnectDB = async()=>{
    try {
        await mongoose.connect(process.env.DB_URL)
        console.log('Connected to DB');
    } catch (error) {
        console.log(error);
    }
}

module.exports = ConnectDB