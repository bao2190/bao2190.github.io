"use strict";

// Small shared script for every page: keeps the footer year current.
(() => {
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
