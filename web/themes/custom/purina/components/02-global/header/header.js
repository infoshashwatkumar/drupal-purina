(function (Drupal, once) {
  Drupal.behaviors.socialShareToggle = {
    attach: function (context) {
      once("shareToggle", context.querySelectorAll(".share-icon")).forEach(
        function (el) {
          el.addEventListener("click", function () {
            document.querySelector(".social-share").classList.toggle("open");
          });
        },
      );
    },
  };
})(Drupal, once);
(function (Drupal, once) {
  Drupal.behaviors.customNavigation = {
    attach: function (context, settings) {
      // Class equivalent (optional use)
      function ExampleModule(el) {
        this.el = el;
        console.log(el.textContent, "- From the example module");
      }

      // Initialize class (if needed)
      once("exampleModule", context.querySelectorAll(".some-selector")).forEach(
        function (el) {
          new ExampleModule(el);
        },
      );

      // Navigation toggle
      once(
        "navToggle",
        context.querySelectorAll(".nav__open, .nav__close"),
      ).forEach(function (el) {
        jQuery(el).on("click", function () {
          var $wrapper = jQuery(".wrapper");
          var $nav = jQuery(".navigation");

          if ($wrapper.hasClass("open")) {
            $wrapper.removeClass("open");

            setTimeout(function () {
              $nav.removeClass("active");
            }, 700);
          } else {
            $wrapper.addClass("open");

            $nav.addClass("active").height($wrapper.height());
          }
        });
      });

      // Share toggle
      once("shareToggle", context.querySelectorAll(".share-icon")).forEach(
        function (el) {
          jQuery(el).on("click", function () {
            jQuery(".social-share").toggleClass("open");
          });
        },
      );
    },
  };
})(Drupal, once);
