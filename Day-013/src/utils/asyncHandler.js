const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next))
      .catch((err) => next(err));
  };
};

// const ayncHandler = (fn) => async (requestAnimationFrame, resizeBy, next) => {
//     try{
//         await fn(requestAnimationFrame, res, next)
//     } catch(erro){
//         res.status(erro.code || 500).json({
//             success: false,
//             message: false
//         })
//     }
// }

export {asyncHandler}