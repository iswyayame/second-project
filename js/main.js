$(function() {
$('.cust__slider').slick({
  arrows:  false,
  dots: true,
})

 $('.cust__prev').on('click', function (e) {
    e.preventDefault()
    $('.cust__slider').slick('slickPrev')
  })
  $('.cust__next').on('click', function (e) {
    e.preventDefault()
    $('.cust__slider').slick('slickNext')
  })
  const boxes = Array.from(document.querySelectorAll(".program__acc-head"));
  
  boxes.forEach((box) => {
    box.addEventListener("click", boxHandler);

  });
  function boxHandler(e) {
    e.preventDefault();
    let currentBox = e.target.closest(".program__acc-head");
    let currentContent = e.target.nextElementSibling;
    currentBox.classList.toggle("active");
    if (currentBox.classList.contains("active")) {
      currentContent.style.maxHeight = currentContent.scrollHeight + "px";
    } else {
      currentContent.style.maxHeight = 0;
    }
  }

})