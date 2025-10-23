require('dotenv').config()

const express = require('express')
const morgan = require('morgan')
const cors = require('cors')


const connectDB = require('./db')
const usersRouter = require('./routers/users')

const app = express()

app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

app.use('/api', usersRouter)

app.use((err, req, res, next) => {
  console.error(err);
  // أخطاء Mongoose الشائعة
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: 'خطأ تحقق', errors: err.errors });
  }
  if (err.code === 11000) { // duplicate key (unique)
    return res.status(409).json({ message: 'قيمة مكررة', key: err.keyValue });
  }
  res.status(500).json({ message: 'خطأ داخلي' });
});


const PORT = process.env.PORT || 3000

connectDB(process.env.MONGODB_URI);
app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
