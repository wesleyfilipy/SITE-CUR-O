(function () {
  "use strict";
  var producer = (window.LEGIAO_CONFIG || {}).producer || {};
  document.querySelectorAll("[data-config]").forEach(function (el) {
    var value = producer[el.getAttribute("data-config")];
    if (value) el.textContent = value;
  });
  if (producer.email) {
    document.querySelectorAll("[data-config-email]").forEach(function (a) {
      a.href = "mailto:" + producer.email;
    });
  }
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
