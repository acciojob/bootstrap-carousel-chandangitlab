//your code here
$(document).ready(function () {
  $(".left").click(function () {
    $("#myCarousel").carousel("prev");
  });

  $(".right").click(function () {
    $("#myCarousel").carousel("next");
  });
});