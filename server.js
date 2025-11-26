const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const app = express();
const router = express.Router();
app.use(express.json());


dotenv.config();
const port = process.env.PORT || 3000;


app.get('/', (req, res) => {
    res.send('Hello World!');
});
const eventsRouter = require('./routes/events');
app.use('/api/events', eventsRouter);
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
}
);
