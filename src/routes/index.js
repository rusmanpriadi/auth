const { AuthRouter } = require("./auth.route");

const express = require("express");
const path = require("path");

const _routes = [
  ["/api/auth", AuthRouter],

  ["/public", express.static(path.join(process.cwd(), "public"))],
];

const routes = (app) => {
  _routes.forEach((route) => {
    const [url, router] = route;
    app.use(url, router);
  });
};

module.exports = { routes };
