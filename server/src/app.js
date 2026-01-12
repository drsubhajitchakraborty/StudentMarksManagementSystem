const express = require('express');
const app = express();
const connectDB = require('./config/db');

connectDB();
app.use(express.json());

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/admin', require('./routes/admin.routes'));
app.use('/api/student', require('./routes/student.routes'));

app.use(require('./middlewares/error.middleware'));

module.exports = app;
