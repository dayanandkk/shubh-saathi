(function () {
  var CFG = window.SAATHI_CONFIG || {};
  var PREVIEW = !CFG.API_URL;

  var SAMPLE = [
    { id: 'P001', slug: 'sai-kripa-packers-movers', name: 'Sai Kripa Packers & Movers', category: 'Packers & movers', city: 'Bangalore', areas: 'All of Bangalore',
      bio: 'A family-run moving team that plans your shifting around your Griha Pravesh muhurat, with careful packing for idols and puja items.',
      services: ['Home shifting', 'Puja room packing', 'Muhurat-timed moves', 'Unpacking & setup'], occasions: ['Griha Pravesh', 'House shifting'],
      languages: 'Kannada, Hindi, Tamil', years: '8', code: 'SAIKRIPA501', verifiedOn: 'November 2026', logo: '', cover: '', photos: [] },
    { id: 'P002', slug: 'pt-raghavendra-joshi', name: 'Pt. Raghavendra Joshi', category: 'Astrologer', city: 'Bangalore', areas: 'Jayanagar, Bangalore',
      bio: 'Kundli, muhurat and remedy guidance for life events.', services: ['Kundli reading', 'Muhurat dates', 'Remedies'], occasions: ['Vivah / wedding', 'Griha Pravesh'],
      languages: 'Kannada, Hindi, Marathi', years: '15', code: 'JOSHI501', verifiedOn: 'November 2026', logo: '', cover: '', photos: [] },
    { id: 'P003', slug: 'glow-by-meera', name: 'Glow by Meera', category: 'Makeup artist', city: 'Bangalore', areas: 'HSR Layout, Bangalore',
      bio: 'Bridal and festive makeup, mehndi on request.', services: ['Bridal makeup', 'Party makeup', 'Mehndi'], occasions: ['Vivah / wedding', 'Engagement'],
      languages: 'Hindi, English', years: '6', code: 'GLOW501', verifiedOn: 'November 2026', logo: '', cover: '', photos: [] },
    { id: 'P004', slug: 'annapurna-satvik-caterers', name: 'Annapurna Satvik Caterers', category: 'Caterer', city: 'Bangalore', areas: 'Malleshwaram, Bangalore',
      bio: 'Satvik, no onion-garlic menus for pujas and havans.', services: ['Puja bhog', 'Satvik thali', 'Prasad sweets'], occasions: ['Satyanarayan Katha', 'Griha Pravesh'],
      languages: 'Kannada, Tamil', years: '12', code: 'ANNAPURNA501', verifiedOn: 'November 2026', logo: '', cover: '', photos: [] }
  ];

  var TINTS = { 'Astrologer': '#F3E3C8', 'Wedding planner': '#F2D6D3', 'Makeup artist': '#EBD9E6', 'Mehndi artist': '#EBD9E6', 'Packers & movers': '#D9E4EC',
    'Caterer': '#E4EBD6', 'Sweets': '#F3E3C8', 'Photographer': '#E2DDD6', 'Builder & realty': '#DCE6E2', 'Interior designer': '#DCE6E2' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function initials(n) { return n.replace(/^(Pt\.|Dr\.|Shri)\s+/i, '').split(/\s+/).map(function (w) { return w[0]; }).slice(0, 2).join('').toUpperCase(); }
  function $(id) { return document.getElementById(id); }
  function avatar(p) { return p.logo ? '<div class="avatar" style="background-image:url(\'' + esc(p.logo) + '\')" role="img" aria-label="' + esc(p.name) + ' logo"></div>' : '<div class="avatar" aria-hidden="true">' + esc(initials(p.name)) + '</div>'; }
  function cover(p) { return p.cover ? 'background-image:url(\'' + esc(p.cover) + '\')' : 'background-color:' + (TINTS[p.category] || '#E8DDD3'); }
  var VERIFIED = '<span class="verified"><img src="assets/mark.svg" alt="">Verified</span>';

  if (PREVIEW) $('previewFlag').innerHTML = '<div class="preview-flag">Preview with sample partners. Add the API link in assets/config.js to show real partners.</div>';

  function loadPartners() {
    if (PREVIEW) return Promise.resolve(SAMPLE);
    return fetch(CFG.API_URL + '?action=partners').then(function (r) { return r.json(); }).then(function (d) { return d.partners || []; });
  }

  /* ---------------- Directory ---------------- */
  function directory(partners) {
    var state = { cat: 'All', q: '', city: '' };
    var cats = ['All'].concat(partners.map(function (p) { return p.category; }).filter(function (c, i, a) { return c && a.indexOf(c) === i; }).sort());
    var cities = partners.map(function (p) { return p.city; }).filter(function (c, i, a) { return c && a.indexOf(c) === i; }).sort();
    $('city').innerHTML = '<option value="">All cities</option>' + cities.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('');

    function render() {
      $('chips').innerHTML = cats.map(function (c) {
        return '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="' + (c === state.cat) + '">' + (c === 'All' ? 'All partners' : esc(c)) + '</button>';
      }).join('');
      var q = state.q.toLowerCase();
      var list = partners.filter(function (p) {
        if (state.cat !== 'All' && p.category !== state.cat) return false;
        if (state.city && p.city !== state.city) return false;
        if (!q) return true;
        return [p.name, p.category, p.areas, p.bio, (p.services || []).join(' '), (p.occasions || []).join(' ')].join(' ').toLowerCase().indexOf(q) > -1;
      });
      $('count').textContent = list.length + (list.length === 1 ? ' partner' : ' partners');
      $('grid').innerHTML = list.length ? list.map(function (p) {
        var url = 'partner?p=' + encodeURIComponent(p.slug);
        return '<article class="card"><div class="cover" style="' + cover(p) + '">' + avatar(p) + VERIFIED + '</div>' +
          '<div class="body"><p class="cat">' + esc(p.category) + '</p><h3>' + esc(p.name) + '</h3>' +
          '<p class="muted" style="margin:0;font-size:14px">' + esc(p.areas || p.city) + '</p>' +
          '<p class="line">' + esc(p.bio) + '</p>' + (p.languages ? '<p class="muted" style="margin:0;font-size:13px">Speaks ' + esc(p.languages) + '</p>' : '') +
          '<div class="actions"><a class="btn btn-outline" href="' + url + '">View profile</a><a class="btn btn-primary" href="' + url + '#callback">Get a call back</a></div></div></article>';
      }).join('') : '<div class="empty"><h3>No partners found</h3><p class="muted">Try another category, or call 9869 92 92 92 and we will help you find someone.</p></div>';
    }
    $('chips').addEventListener('click', function (e) { var b = e.target.closest('.chip'); if (b) { state.cat = b.getAttribute('data-cat'); render(); } });
    $('searchForm').addEventListener('submit', function (e) { e.preventDefault(); state.q = $('q').value.trim(); state.city = $('city').value; render(); $('grid').scrollIntoView({ behavior: 'smooth' }); });
    $('q').addEventListener('input', function () { state.q = $('q').value.trim(); render(); });
    $('city').addEventListener('change', function () { state.city = $('city').value; render(); });
    render();
  }

  /* ---------------- Partner page ---------------- */
  function partnerPage(partners) {
    var slug = new URLSearchParams(location.search).get('p') || '';
    var p = partners.filter(function (x) { return x.slug === slug; })[0];
    var root = $('partnerRoot');
    if (!p) {
      root.innerHTML = '<div class="section"><div class="empty"><h1 style="font-size:28px">This page is not available</h1><p class="muted">The partner may have moved or is not live yet.</p><a class="btn btn-primary" href="./">See all Shubh Saathi partners</a></div></div>';
      return;
    }
    document.title = p.name + ' | Verified Shubh Saathi by BookMyPooja';
    var meta = document.querySelector('meta[name=description]'); if (meta) meta.setAttribute('content', p.bio);
    var list = function (a) { return (a || []).map(function (s) { return '<span>' + esc(s) + '</span>'; }).join(''); };

    root.innerHTML =
      '<p class="crumbs"><a href="./">Shubh Saathi</a> / <a href="./">' + esc(p.category) + '</a> / <span style="color:var(--ink)">' + esc(p.name) + '</span></p>' +
      '<div class="p-cover" style="' + cover(p) + '"></div>' +
      '<div class="p-head">' + avatar(p) + '<div class="info">' +
        '<span class="verified"><img src="assets/mark.svg" alt="">Verified Shubh Saathi</span>' +
        '<h1>' + esc(p.name) + '</h1>' +
        '<p class="muted" style="margin:0">' + esc(p.category) + ' · ' + esc(p.areas || p.city) + (p.languages ? ' · Speaks ' + esc(p.languages) : '') + '</p></div>' +
        '<button type="button" class="btn btn-outline" id="shareBtn">Share page</button></div>' +
      '<div class="p-layout"><div class="p-main">' +
        '<section class="box"><h2>About</h2><p style="margin:0">' + esc(p.bio) + '</p>' + (p.years ? '<p class="muted" style="margin:10px 0 0">' + esc(p.years) + ' years in business</p>' : '') + '</section>' +
        (p.services && p.services.length ? '<section class="box"><h2>Services</h2><div class="tags">' + list(p.services) + '</div></section>' : '') +
        (p.occasions && p.occasions.length ? '<section class="box"><h2>Occasions served</h2><div class="tags">' + list(p.occasions) + '</div></section>' : '') +
        (p.photos && p.photos.length ? '<section><h2 style="font-size:23px;margin-bottom:12px">Photos</h2><div class="gallery">' + p.photos.map(function (u, i) {
          return '<img loading="lazy" src="' + esc(u) + '" alt="Work by ' + esc(p.name) + ', photo ' + (i + 1) + '">'; }).join('') + '</div></section>' : '') +
        (p.code ? '<section class="puja"><div style="flex:1 1 300px"><h2>Planning a puja too?</h2><p>Use code <strong>' + esc(p.code) + '</strong> for a blessing on any dakshina package.</p></div>' +
          '<a class="btn" style="background:#fff;color:var(--maroon);border-color:#fff" href="' + esc(CFG.BOOKING_URL) + '" target="_blank" rel="noopener">Book a puja</a></section>' : '') +
      '</div><aside class="p-side" id="callback"><div class="box" id="enquiryBox"></div>' +
        '<div class="since"><img src="assets/verified-badge.png" alt="Verified Shubh Saathi by BookMyPooja badge"><p class="note">Verified Shubh Saathi' + (p.verifiedOn ? ' since ' + esc(p.verifiedOn) : '') + '. Partners are checked by BookMyPooja before going live.</p></div>' +
      '</aside></div>' +
      '<div class="sticky-cta"><a class="btn btn-primary" href="#callback">Get a call back</a></div>';

    enquiryForm(p);
    $('shareBtn').addEventListener('click', function () {
      var data = { title: p.name + ' | Shubh Saathi', text: p.name + ', a verified Shubh Saathi by BookMyPooja', url: location.href };
      if (navigator.share) navigator.share(data).catch(function () {});
      else window.open('https://wa.me/?text=' + encodeURIComponent(data.text + ' ' + data.url), '_blank');
    });
    if (location.hash === '#callback') setTimeout(function () { $('callback').scrollIntoView(); }, 50);
  }

  function enquiryForm(p) {
    var box = $('enquiryBox');
    var occ = (p.occasions && p.occasions.length ? p.occasions : ['Griha Pravesh', 'Vivah / wedding', 'Other']);
    box.innerHTML =
      '<form class="form" id="enq" novalidate><h2>Get a call back from ' + esc(p.name) + '</h2>' +
      '<p class="note">Free, no obligation.</p>' +
      '<label>Your name<input type="text" name="name" autocomplete="name" required maxlength="80"></label>' +
      '<label>WhatsApp number<input type="tel" name="phone" inputmode="numeric" autocomplete="tel" placeholder="10-digit mobile" required></label>' +
      '<div class="two"><label>Occasion<select name="occasion">' + occ.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '<option>Other</option></select></label>' +
      '<label>Date<input type="date" name="date"></label></div>' +
      '<label>Area / locality<input type="text" name="area" placeholder="e.g. Whitefield" maxlength="80"></label>' +
      '<label class="hp" aria-hidden="true">Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label>' +
      '<label class="consent"><input type="checkbox" name="consent">I agree that BookMyPooja may share my details with ' + esc(p.name) + ' for this enquiry.</label>' +
      '<p class="err" id="enqErr" role="alert"></p>' +
      '<button class="btn btn-primary" type="submit" disabled id="enqBtn">Request a call back</button>' +
      '<p class="note">Shared with this partner only. Never shown publicly.</p></form>';
    var f = $('enq');
    f.consent.addEventListener('change', function () { $('enqBtn').disabled = !f.consent.checked; });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var phone = f.phone.value.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
      if (!f.name.value.trim()) return showErr('Please enter your name.');
      if (!/^[6-9]\d{9}$/.test(phone)) return showErr('Please enter a valid 10-digit mobile number.');
      if (!f.consent.checked) return showErr('Please tick the consent box.');
      var body = { partnerId: p.id, name: f.name.value.trim(), phone: phone, occasion: f.occasion.value, date: f.date.value, area: f.area.value.trim(), consent: true, website: f.website.value };
      $('enqBtn').disabled = true; $('enqBtn').textContent = 'Sending…'; showErr('');
      var send = PREVIEW ? Promise.resolve({ ok: true }) :
        fetch(CFG.API_URL, { method: 'POST', body: JSON.stringify(body) }).then(function (r) { return r.json(); });
      send.then(function (res) {
        if (!res.ok) throw new Error(res.error || 'Could not send');
        box.innerHTML = '<div class="sent"><h2>Request sent</h2><p style="margin:0">' + esc(p.name) + ' will call you shortly. We will also check in on WhatsApp to make sure all went well.</p>' +
          '<a class="btn btn-outline" href="./">See more Shubh Saathi partners</a></div>';
      }).catch(function (err) {
        $('enqBtn').disabled = false; $('enqBtn').textContent = 'Request a call back';
        showErr((err && err.message && err.message !== 'Failed to fetch') ? err.message : 'Could not send right now. Please call 9869 92 92 92.');
      });
    });
    function showErr(m) { $('enqErr').textContent = m; }
  }

  loadPartners().then(function (partners) {
    if (document.body.getAttribute('data-page') === 'partner') partnerPage(partners); else directory(partners);
  }).catch(function () {
    var msg = '<div class="empty"><h3>Could not load partners</h3><p class="muted">Please refresh, or call 9869 92 92 92.</p></div>';
    if ($('grid')) { $('grid').innerHTML = msg; $('count').textContent = ''; } else $('partnerRoot').innerHTML = '<div class="section">' + msg + '</div>';
  });
})();
