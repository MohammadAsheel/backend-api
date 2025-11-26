local run instruction would be the :
github repo link:

git clone link
and server.js

Api url from render: 

authentication is with middleware auth.js
const authMiddleware = (req, res, next) => {
    
    const apiKey = req.headers['x-api-key'];
    if (apiKey && apiKey === process.env.API_KEY) {
        next();
    } else {
        res.status(401).json({ error: 'Unauthorized' });
    }
};
module.exports = authMiddleware;

and the endpoint would be 
post http://localhost:3000/api/events
get http://localhost:3000/api/events
put http://localhost:3000/api/events/1
delete http://localhost:3000/api/events/1
