
export const isSeller = (req, res, next) => {
  if (req.isAuthenticated()) {
   
    if (req.user.seller_id) {
      return next();
    }
    return res.redirect("/login");
  }
  res.redirect("/login");
};

export const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect("/login");
};

