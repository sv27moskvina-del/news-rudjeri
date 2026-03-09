
"use strict";
$(function () {

  let date = new Date();
  $('.date-now').text(date.toLocaleString().split(',')[0])

  $(".comment-date").each(function () {
    var d = new Date();
    d.setDate(d.getDate() - $(this).data("num"));
    $(this).text(d.toLocaleString().split(',')[0])
  })

  var o = document.querySelectorAll(".door"),
    r = document.querySelectorAll(".door__sales"),
    c = (document.querySelector(".door__wrapper"),
      document.querySelector(".spin-result-wrapper")),
    k = (document.querySelector(".pop-up-button"),
      document.querySelector(".order_block"),
      document.getElementById("door__1")),
    u = document.getElementById("door__2"),
    l = document.getElementById("door__3"),
    s = document.getElementById("door__sales1"),
    a = document.getElementById("door__sales2"),
    d = document.getElementById("door__sales3"),
    p = $("#discount").text();

  function m(e) {
    console.log(i)
    e.currentTarget.classList.add("open"),
      setTimeout(function () { c.style.display = "block" }, 2500),
      r.forEach(function (e) {
        k.classList.contains("open") ? (s.innerHTML = p + "%", a.innerHTML = "35%", d.innerHTML = "25%") : u.classList.contains("open") ? (a.innerHTML = p + "%", s.innerHTML = "25%", d.innerHTML = "35%") : l.classList.contains("open") && (s.innerHTML = "35%", d.innerHTML = p + "%", a.innerHTML = "25%")
      });

    for (var t = 0; t < o.length; t++)!function (e) {
      o[e].classList.contains("open") || setTimeout(function () { o[e].classList.add("open") }, 1500)
    }(t);

    for (var n = 0; n < o.length; n++)o[n].removeEventListener("click", m)
    for (var n = 0; n < o.length; n++)o[n].removeEventListener("touchend", m)
  }

  o.forEach(function (e) {
    e.addEventListener("click", m)
    //e.addEventListener("touchend",m)
  })


  var e = [],
    t = "",
    i = "";
  $("#show-test").click((function (e) {
    e.preventDefault(), $(".quiz-item").removeClass("active"), $(
      this).parents(".quiz-item").next().addClass("active")
  })), $(".quiz-item .btn-main-2")
    .click((function (n) {
      n.preventDefault(), $(".quiz-item").removeClass("active"), $(this).parents(
        ".quiz-item").next().addClass("active"), i = $(this).parents(".quiz-item")
          .find("p").text(), t = $(this).parents(".quiz-item").hasClass("-range") ? $(this)
            .parents(".quiz-item").find("input[type=radio]:checked").val() : $(this).parents(
              ".quiz-item").hasClass("-checkboxes") ? $(this).parents(".quiz-item").find(
                "input[type=checkbox]:checked").parent().text() : $(this).parents(
                  ".quiz-item").find("input[type=radio]:checked").parent().text(), e
                    .push({ q: i, a: t })
    })), $(".last-click").click((function (t) {
      t.preventDefault(), $(
        ".order-form").find("input[name='question_answer']").val(JSON.stringify(e)),
        $(".result-block").show()
    })), $(document).on("submit", ".order-form", (function () {
      if (
        0 != t.length) {
        var e = $(this).serializeArray(),
          i = !1;
        $(e).each((function (t, n) {
          "question_answer" == n.name && (n.value = JSON.parse(n
            .value)), "address" == n.name && (i = !0), "name" != n
              .name && "phone" != n.name && "address" != n.name &&
            "client_data" != n.name || delete e[t]
        })), e = e.filter((function (
          e) { return null != e })), 0 == i && $(this).append(
            "<input type='hidden' name='address' />"), $(this).find(
              "input[name='address']").val(JSON.stringify(e))
      }
    }))

})


$('.sendcomment').click(function () {
  let name = $('#textboxname').val();
  let msg = $('#textboxtext').val();


  if (name == '') {
    $('#textboxname').css('border', '1px solid red');
  } else {
    $('#textboxname').css('border', '1px solid gray')
  }

  if (msg == '') {
    $('#textboxtext').css('border', '1px solid red');
  } else {
    $('#textboxtext').css('border', '1px solid gray')
  }
  if (name == "" || msg == "") return false;

  var today = new Date();
  var dd = today.getDate();
  var mm = today.getMonth() + 1;
  var yyyy = today.getFullYear();
  if (dd < 10) { dd = '0' + dd } if (mm < 10) { mm = '0' + mm } today = dd + '.' + mm + '.' + yyyy;
  let totalmsg = $('.comments');
  let newmsg = $(`<div class="comm-block">
        <img src="https://amazing-cdn.com/avatars/ru/w0.jpg" class="ava-img">
        <div class="comm-txt">
            <strong>${name}</strong>
            <p>${msg}</p>
            <div class="add-links"><span class="comment-date" data-num="0">${today}</span></div>
        </div>`);


  totalmsg.prepend(newmsg);


  $('.add-comm').hide(300);
})


$(".close-popup, .pop-up-button").click(function (e) {
  e.preventDefault(), $(".spin-result-wrapper").fadeOut()
});

var intr, time = 600;

function start_timer() {
  intr = setInterval(tick, 1e3)
}

function tick() {
  if (0 < time) {
    time -= 1;
    var e = Math.floor(time / 60),
      t = 10 <= (t = time - 60 * e) ? t : "0" + t;
    if (e < 0 && (e = 0), $("#min").html("0" + e), $("#sec").html(t), 0 == e && 0 == t) return clearInterval(intr), !1
  }
}

function spin() {
  $('.box').removeAttr('onclick')
  setTimeout(function () {
    $(".door__wrapper").fadeOut(), $(".order_block").fadeIn()
  }, 3e3),

    setTimeout(function () { start_timer() }, 5e3)
}



$(document).on("click", "a, .scroll, .pop-up-button, .close-popup, .vtgoodlink", function (e) {
  if ($('.order_block').is(':visible')) $("html, body").animate({ scrollTop: $("#form-block small").offset().top - ($(window).height() - $("#form-block small").outerHeight(true)) + 10 }, 800)
  else $("html,body").animate({ scrollTop: $(".door__wrapper").offset().top - 60 }, 800)
  return e.preventDefault(), !1
});


