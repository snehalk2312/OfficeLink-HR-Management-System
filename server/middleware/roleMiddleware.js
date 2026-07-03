export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    const userRole = String(req.user?.role || "").trim().toLowerCase();
    const allowedRoles = roles.map((r) => String(r).trim().toLowerCase());

    if (!userRole || !allowedRoles.includes(userRole)) {
      return res.status(403).json({
        msg: "Access denied",
        userRole,
        allowedRoles,
        user: req.user,
      });
    }

    next();
  };
};