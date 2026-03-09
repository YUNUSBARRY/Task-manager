module.exports.asyncWrapper = (fn) => {
  return async function (req, res, next) {
    try {
      await fn(req, res, next);
    } catch (error) {
      next(error);
    }
  };
};


// module.exports.asyncWrapper = (fn) => {
//   return async function (req, res, next) {
//     await fn(req, res).catch(next);
//   };
// };