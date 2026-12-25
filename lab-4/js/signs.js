$(function () {
  $(document).tooltip({
    items: "img[data-hint]",
    content: function () {
      return $(this).data("hint");
    },
    position: { my: "center top+10", at: "center bottom", collision: "flipfit" }
  });
});
