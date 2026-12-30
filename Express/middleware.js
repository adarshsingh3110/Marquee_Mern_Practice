// Built in middleware

//express.json()

export const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next(); 
};