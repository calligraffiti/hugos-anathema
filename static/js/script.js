// CLOSE MOBILE NAVIGATION WINDOW
function closeNav() {
  var inputs = document.querySelectorAll('.navigation__checkbox')
  for (var i = 0; i < inputs.length; i++) {
    inputs[i].checked = false
  }
}

document.addEventListener('DOMContentLoaded', function () {
  var links = document.querySelectorAll('.navigation__list .navigation__link')
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', closeNav)
  }
})
