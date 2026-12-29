module.exports = (fn) => {
    return (req, res, next)=> {
        fn(req, res, next).catch(next);
    };
};
/// wrap asyc function (error handling ke liye  yaha utilks folder me wrapAsync.js file banai h aur usme ye code likha h jisse ki error handling easy ho jaye)
// isko app.js me import karna hoga aur uske baad async function ke sath wrapAsync use karna hoga