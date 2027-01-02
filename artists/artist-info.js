// ─────────────────────────────────────────────
// ARTIST INFO — edit this list, every artist page reads from it
// partner:     must match a name in this list, "" = none
// fandom:      "" = not shown
// translators: X usernames without the @, [] = not shown
// ─────────────────────────────────────────────
const ARTIST_INFO = {
  Auau:      { photo: "Auau.jpg", partner: "Save", fandom: "", translators: [] },
  Copper:    { photo: "Copper.jpg", partner: "Fifa", fandom: "", translators: [] },
  Few:       { photo: "Few.jpg", partner: "Gems", fandom: "", translators: [] },
  Fifa:      { photo: "Fifa.jpg", partner: "Copper", fandom: "", translators: [] },
  FirstOne:  { photo: "Firstone.jpg", partner: "Tle", fandom: "Tidfon", translators: ["babynnuayy4", "FirstoneCentral"] },
  Gems:      { photo: "gems.jpg", partner: "Few", fandom: "", translators: [] },
  Jamessu:   { photo: "Jamessu.jpg", partner: "", fandom: "", translators: [] },
  Jimmy:     { photo: "Jimmy.jpg", partner: "", fandom: "", translators: [] },
  JJ:        { photo: "JJ.jpg", partner: "Net", fandom: "", translators: ["chaipopadkhai"] },
  JT:        { photo: "JT.jpg", partner: "Ohm", fandom: "", translators: [] },
  Keng:      { photo: "keng.jpg", partner: "Namping", fandom: "", translators: ["moonrabbit1702"] },
  Kim:       { photo: "kim.jpg", partner: "Latte", fandom: "", translators: [] },
  Kong:      { photo: "Kong.jpg", partner: "Thomas", fandom: "", translators: [] },
  Latte:     { photo: "Latte.jpg", partner: "Kim", fandom: "", translators: [] },
  Mark:      { photo: "Mark.jpg", partner: "", fandom: "", translators: [] },
  Max:       { photo: "Max.jpg", partner: "Nat", fandom: "Heartdisk", translators: [] },
  Namping:   { photo: "Namping.jpg", partner: "Keng", fandom: "", translators: ["moonrabbit1702"] },
  Nan:       { photo: "Nan.jpg", partner: "", fandom: "", translators: [] },
  Nat:       { photo: "Nat.jpg", partner: "Max", fandom: "Heartdisk", translators: [] },
  Net:       { photo: "Net.jpg", partner: "JJ", fandom: "", translators: ["chaipopadkhai"] },
  Nick:      { photo: "Nick.jpg", partner: "", fandom: "", translators: [] },
  Nine:      { photo: "Nine.jpg", partner: "", fandom: "", translators: [] },
  North:     { photo: "North.jpg", partner: "Otto", fandom: "", translators: [] },
  Nunew:     { photo: "Nunew.jpg", partner: "Zee", fandom: "ZonZon", translators: [] },
  Ohm:       { photo: "Ohm.jpg", partner: "JT", fandom: "", translators: [] },
  Otto:      { photo: "Otto.jpg", partner: "North", fandom: "", translators: [] },
  Park:      { photo: "Park.jpg", partner: "", fandom: "", translators: [] },
  Patji:     { photo: "Patji.jpg", partner: "Ryujin", fandom: "", translators: [] },
  Pete:      { photo: "Pete.jpg", partner: "", fandom: "", translators: [] },
  Phupha:    { photo: "Phupha.jpg", partner: "", fandom: "", translators: [] },
  Poppy:     { photo: "Poppy.jpg", partner: "", fandom: "", translators: [] },
  Por:       { photo: "Por.jpg", partner: "Teetee", fandom: "Vava", translators: [] },
  Porsche:   { photo: "Porsche.jpg", partner: "", fandom: "", translators: [] },
  Pung:      { photo: "Pung.jpg", partner: "", fandom: "", translators: [] },
  Reeonn:    { photo: "Reeonn.jpg", partner: "", fandom: "", translators: [] },
  Ryujin:    { photo: "Ryujin.jpg", partner: "Patji", fandom: "", translators: [] },
  Save:      { photo: "Save.jpg", partner: "Auau", fandom: "", translators: [] },
  Teddy:     { photo: "Teddy.jpg", partner: "", fandom: "", translators: [] },
  Teetee:    { photo: "teetee.jpg", partner: "Por", fandom: "Vava", translators: [] },
  Thee:      { photo: "Thee.jpg", partner: "Wave", fandom: "", translators: [] },
  Thomas:    { photo: "Thomas.jpg", partner: "Kong", fandom: "", translators: [] },
  Tle:       { photo: "tle.jpg", partner: "FirstOne", fandom: "Tidfon", translators: ["babynnuayy4", "FirstoneCentral"] },
  Tommy:     { photo: "Tommy.jpg", partner: "", fandom: "", translators: [] },
  Ton:       { photo: "Ton.jpg", partner: "", fandom: "", translators: [] },
  Tutor:     { photo: "Tutor.jpg", partner: "Yim", fandom: "", translators: [] },
  Wave:      { photo: "Wave.jpg", partner: "Thee", fandom: "", translators: [] },
  Yim:       { photo: "Yim.jpg", partner: "Tutor", fandom: "", translators: [] },
  Zee:       { photo: "Zee.jpg", partner: "Nunew", fandom: "ZonZon", translators: [] },
};

(() => {
  // page name from the address: /artists/FirstOne.html -> firstone
  const page = decodeURIComponent(location.pathname).split('/').filter(Boolean).pop().replace(/\.html$/i, '').toLowerCase();
  const name = Object.keys(ARTIST_INFO).find(n => n.toLowerCase() === page);
  if (!name) return;
  const info = ARTIST_INFO[name];

  const style = document.createElement('style');
  style.textContent = `
    .meta-item a.partner-link { display: flex; align-items: center; gap: 10px; margin-top: 4px; color: #fff; font-size: 15px; font-weight: 700; letter-spacing: 0; text-transform: none; text-decoration: none; }
    .partner-link img { width: 44px; height: 44px; border-radius: 50%; object-fit: cover; border: 2px solid #fff; }
    .partner-link:hover { text-decoration: underline; }
    .translators-bar { border-top: 1px solid rgba(255,255,255,0.12); flex-wrap: wrap; }
  `;
  document.head.appendChild(style);

  const add = (parent, tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    parent.appendChild(el);
    return el;
  };

  const meta = document.querySelector('.hero-meta');
  const partner = ARTIST_INFO[info.partner];
  if (meta && partner) {
    const item = add(meta, 'div', 'meta-item', 'Official Partner');
    const link = add(item, 'a', 'partner-link');
    link.href = info.partner + '.html';
    const img = add(link, 'img');
    img.src = partner.photo;
    img.alt = '';
    link.append(info.partner);
  }
  if (meta && info.fandom) {
    const item = add(meta, 'div', 'meta-item', 'Fandom Name');
    add(item, 'span', '', info.fandom);
  }

  const socials = document.querySelector('.socials-bar');
  if (socials && info.translators.length) {
    const bar = document.createElement('div');
    bar.className = 'socials-bar translators-bar';
    add(bar, 'span', 'socials-label', 'Reliable Translators');
    info.translators.forEach(user => {
      const link = add(bar, 'a', 'social-link', '@' + user);
      link.href = 'https://x.com/' + user;
      link.target = '_blank';
      link.rel = 'noopener';
    });
    socials.after(bar);
  }
})();