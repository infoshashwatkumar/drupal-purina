(function (Drupal, once) {
  Drupal.behaviors.counterAnimation = {
    attach: function (context, settings) {
      function runCounter() {
        once(
          "counterAnimation",
          context.querySelectorAll(".counter__value"),
        ).forEach(function (el) {
          var $el = jQuery(el);
          var countTo = $el.attr("data-count");
          var elementBottom = $el.position().top + $el.outerHeight();

          if (
            jQuery(window).scrollTop() + jQuery(window).height() >
            elementBottom
          ) {
            jQuery({ countNum: $el.text() }).animate(
              { countNum: countTo },
              {
                duration: 800,
                easing: "linear",
                step: function () {
                  $el.text(Math.floor(this.countNum));
                },
                complete: function () {
                  $el.text(this.countNum);
                },
              },
            );
          }
        });
      }

      // Attach scroll event once
      once("counterScroll", document).forEach(function () {
        window.addEventListener("scroll", function () {
          runCounter();
        });
      });
    },
  };
})(Drupal, once);
