const express = require('express');
const employeeRouter = require('./router/employeeRouter')
const userRouter = require('./router/userRoute')
const app = express();
const errorHandler = require('./middleware/errorHandler')
const logging = require('./middleware/logging')
const cors = require('./middleware/corsMiddleware')
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { connectRedis } = require('./config.js/redis');
app.use(express.json());

app.use(logging);
app.use('/employee', employeeRouter);
app.use('/user', userRouter);
app.use('/students', userRouter);
app.use(errorHandler);
app.use(cors.corsData);
app.use(helmet());


const startServer = async()=> {
    //await connectRedis();
app.listen('3000', ()=>{
    console.log('Server is running on port 3000!!')
}
)
}

startServer();

