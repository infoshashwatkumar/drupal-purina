(function (Drupal, once) {
  Drupal.behaviors.customFeatures = {
    attach: function (context) {
      var $ = jQuery;

      // 🔹 Cropper initialization
      once("cropperInit", context.querySelectorAll("#imagetest")).forEach(
        function (el) {
          var $el = $(el);

          if (typeof $el.cropper === "function") {
            $el.cropper({
              preview: ".preview",
            });
          }
        },
      );

      // 🔹 Datepicker
      once("datePickerInit", context.querySelectorAll("#petBirthday")).forEach(
        function (el) {
          if (typeof $(el).datepicker === "function") {
            $(el).datepicker();
          }
        },
      );

      // 🔹 Share icon (mailto)
      once("shareMail", context.querySelectorAll(".share-icon")).forEach(
        function (el) {
          $(el).on("click", function () {
            console.log("mailto:yourname@email.co");

            var mailLink = document.querySelector(".social-share #mailto");
            if (mailLink) {
              mailLink.setAttribute("href", "mailto:yourname@email.co");
            }
          });
        },
      );

      // 🔹 Go to top
      once("goTop", context.querySelectorAll(".gototop")).forEach(
        function (el) {
          $(el).on("click", function () {
            $("html, body").animate({ scrollTop: 0 }, 1000);
          });
        },
      );
    },
  };
})(Drupal, once);
