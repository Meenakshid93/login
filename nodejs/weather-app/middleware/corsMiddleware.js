const cors = require('cors')

const allowedOrigins = [
  'https://myfrontend.com',
  'https://admin.myfrontend.com',
  'http://localhost:4200'
];

exports.corsData = cors({
     origin: (origin, callback) => {

    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }

  }
});