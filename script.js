(function () {
  var stage = document.getElementById('stage');
  var photoButton = document.getElementById('photoButton');
  var photo = document.getElementById('photo');
  var mood = document.getElementById('mood');
  var options = document.getElementById('options');
  var buttons = options.querySelectorAll('button');

  // Alle Fotos vorab laden, damit der Wechsel sofort klappt
  buttons.forEach(function (b) {
    var img = new Image();
    img.src = 'images/' + b.dataset.photo;
  });

  // Foto antippen / anklicken: Optionen ein- oder ausblenden (für Handy)
  photoButton.addEventListener('click', function () {
    var open = stage.classList.toggle('open');
    photoButton.setAttribute('aria-expanded', String(open));
  });

  // Option wählen: Foto wechseln
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var next = 'images/' + b.dataset.photo;
      photo.classList.add('fading');
      setTimeout(function () {
        photo.src = next;
        photo.alt = b.dataset.alt;
        photo.classList.remove('fading');
      }, 200);

      buttons.forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
      if (b.dataset.label) {
        b.setAttribute('aria-pressed', 'true');
        mood.textContent = b.dataset.label;
        mood.hidden = false;
      } else {
        mood.hidden = true;
      }
    });
  });

  // Kaffee-Infos ein- und ausklappen
  var toggle = document.getElementById('coffeeToggle');
  var info = document.getElementById('coffeeInfo');
  toggle.addEventListener('click', function () {
    var show = info.hidden;
    info.hidden = !show;
    toggle.setAttribute('aria-expanded', String(show));
  });
})();