/* Renders a case-study "story" (list of blocks) into HTML. Used by the website, and at build time for the design canvas. */
(function (root) {
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var C = { lime: '#C8F25C', cyan: '#7DD3FC', text: '#EEF0F7', body: '#C9CDDC', muted: '#A3A8BD', card: 'rgba(13,16,34,.85)', line: 'rgba(255,255,255,.12)' };
  var H2 = 'margin: 0; font-size: clamp(26px, 3.4vw, 40px); line-height: 1.1; letter-spacing: -0.02em; font-weight: 700';
  var H3 = 'margin: 0; font-size: 20px; line-height: 1.3; font-weight: 600';
  var P = 'margin: 0; font-size: 17px; line-height: 1.7; color: ' + C.body;
  var CARD = 'padding: 24px; border-radius: 18px; background: ' + C.card + '; border: 1px solid ' + C.line;
  function list(items, color) {
    return '<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px">' + items.map(function (t) {
      return '<li style="display: flex; gap: 12px; font-size: 16px; line-height: 1.6; color: ' + C.body + '"><span aria-hidden="true" style="flex: none; width: 6px; height: 6px; margin-top: 10px; border-radius: 50%; background: ' + (color || C.lime) + '"></span><span>' + esc(t) + '</span></li>';
    }).join('') + '</ul>';
  }
  function label(t) { return '<span class="mono" style="font-size: 11px; letter-spacing: .12em; color: ' + C.muted + '">' + esc(t) + '</span>'; }
  var R = {
    lead: function (b) {
      return '<div style="display: flex; flex-direction: column; gap: 10px"><span class="disp" style="font-size: 22px; font-weight: 700; color: ' + C.lime + '">' + esc(b.eyebrow) + '</span>' +
        '<p class="disp" style="margin: 0; font-size: clamp(22px, 2.6vw, 30px); line-height: 1.3; font-weight: 600; color: ' + C.text + '">' + esc(b.text) + '</p></div>';
    },
    section: function (b) {
      return '<div style="display: flex; flex-direction: column; gap: 14px; padding-top: 24px"><h2 class="disp" style="' + H2 + '">' + esc(b.title) + '</h2>' +
        '<span aria-hidden="true" style="display: block; height: 2px; width: 100%; background: linear-gradient(90deg, ' + C.lime + ', rgba(200,242,92,0))"></span></div>';
    },
    text: function (b) {
      return '<div style="display: flex; flex-direction: column; gap: 12px; max-width: 860px">' + (b.title ? '<h3 class="disp" style="' + H3 + '; color: ' + C.lime + '">' + esc(b.title) + '</h3>' : '') +
        String(b.body || '').split('\n').map(function (t) { return '<p style="' + P + '">' + esc(t) + '</p>'; }).join('') + '</div>';
    },
    bullets: function (b) {
      return '<div style="display: flex; flex-direction: column; gap: 14px; max-width: 900px">' + (b.title ? '<h3 class="disp" style="' + H3 + '; color: ' + C.lime + '">' + esc(b.title) + '</h3>' : '') + list(b.items) + '</div>';
    },
    phases: function (b) {
      return '<ol style="margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(190px, 100%), 1fr)); gap: 14px">' + b.items.map(function (it, i) {
        return '<li class="case-step" style="' + CARD + '; display: flex; flex-direction: column; gap: 12px"><span class="mono" style="font-size: 11px; letter-spacing: .12em; color: ' + C.lime + '">PHASE 0' + (i + 1) + '</span>' +
          '<strong class="disp" style="font-size: 19px; font-weight: 600; color: ' + C.text + '">' + esc(it.title) + '</strong>' + list(it.points, C.cyan) + '</li>';
      }).join('') + '</ol>';
    },
    image: function (b, base) {
      var src = (base && b.src.indexOf('/') === -1 && b.src.indexOf(':') === -1) ? base + b.src : b.src;
      return '<figure style="margin: 0; display: flex; flex-direction: column; gap: 10px">' +
        '<div style="padding: ' + (b.frame === 'light' ? '14px' : '0') + '; border-radius: 18px; background: ' + (b.frame === 'light' ? '#F4F6FB' : 'transparent') + '; border: 1px solid ' + C.line + '; overflow: hidden">' +
        '<img src="' + esc(src) + '" alt="' + esc(b.alt || '') + '" loading="lazy" style="display: block; width: 100%; height: auto; border-radius: 8px"></div>' +
        (b.caption ? '<figcaption class="mono" style="font-size: 12px; letter-spacing: .08em; color: ' + C.muted + '">' + esc(b.caption) + '</figcaption>' : '') + '</figure>';
    },
    cards: function (b) {
      return '<div style="display: flex; flex-direction: column; gap: 18px">' + (b.title ? '<h3 class="disp" style="' + H3 + '; color: ' + C.lime + '; max-width: 900px">' + esc(b.title) + '</h3>' : '') +
        '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 14px">' + b.items.map(function (it) {
          return '<div class="case-step" style="' + CARD + '; display: flex; flex-direction: column; gap: 10px"><strong class="disp" style="font-size: 18px; font-weight: 600; color: ' + C.text + '">' + esc(it.title) + '</strong><p style="margin: 0; font-size: 15px; line-height: 1.65; color: ' + C.body + '">' + esc(it.body) + '</p></div>';
        }).join('') + '</div></div>';
    },
    personas: function (b) {
      return '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 18px">' + b.items.map(function (p) {
        var initials = p.name.charAt(0);
        var block = function (t, inner) { return '<div style="display: flex; flex-direction: column; gap: 10px">' + label(t) + inner + '</div>'; };
        return '<article style="' + CARD + '; padding: 28px; display: flex; flex-direction: column; gap: 22px">' +
          '<header style="display: flex; align-items: center; gap: 16px"><span aria-hidden="true" class="disp" style="flex: none; width: 56px; height: 56px; border-radius: 50%; background: ' + C.lime + '; color: #06070D; display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 700">' + esc(initials) + '</span>' +
          '<div style="display: flex; flex-direction: column; gap: 2px">' + label(p.label.toUpperCase()) + '<strong class="disp" style="font-size: 22px; font-weight: 700; color: ' + C.text + '">' + esc(p.name) + ', ' + esc(p.role) + '</strong>' + (p.age ? '<span style="font-size: 14px; color: ' + C.muted + '">Age ' + esc(p.age) + '</span>' : '') + '</div></header>' +
          (p.details ? '<dl style="margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(140px, 100%), 1fr)); gap: 12px">' + p.details.map(function (d) { return '<div style="display: flex; flex-direction: column; gap: 4px"><dt class="mono" style="font-size: 10px; letter-spacing: .12em; color: ' + C.muted + '">' + esc(String(d[0]).toUpperCase()) + '</dt><dd style="margin: 0; font-size: 14px; color: ' + C.text + '">' + esc(d[1]) + '</dd></div>'; }).join('') + '</dl>' : '') +
          '<p style="margin: 0; font-size: 15px; line-height: 1.65; color: ' + C.body + '">' + esc(p.about) + '</p>' +
          block(p.goalsLabel || 'GOALS', list(p.goals)) + block(p.painsLabel || 'PAIN POINTS', list(p.pains, '#FF8A7A')) +
          (p.comms || p.tech ? '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr)); gap: 14px">' +
            (p.comms ? block('PREFERRED COMMUNICATION', '<span style="font-size: 15px; line-height: 1.6; color: ' + C.body + '">' + esc(p.comms) + '</span>') : '') +
            (p.tech ? block('TECH SAVVINESS', '<span style="font-size: 15px; line-height: 1.6; color: ' + C.body + '">' + esc(p.tech) + '</span>') : '') + '</div>' : '') +
          (p.motivations ? block('KEY MOTIVATIONS', list(p.motivations, C.cyan)) : '') +
          (p.needs ? block('SPECIFIC NEEDS', '<div style="display: flex; flex-direction: column; gap: 12px">' + p.needs.map(function (n) {
            return '<div style="padding: 14px 16px; border-radius: 12px; border: 1px solid ' + C.line + '; display: flex; flex-direction: column; gap: 8px"><strong style="font-size: 15px; color: ' + C.text + '">' + esc(n.group) + '</strong>' + list(n.points, C.muted) + '</div>';
          }).join('') + '</div>') : '') +
          (p.quote ? '<blockquote class="disp" style="margin: 0; padding: 16px 18px; border-left: 3px solid ' + C.lime + '; border-radius: 0 12px 12px 0; background: rgba(200,242,92,.06); font-size: 17px; line-height: 1.5; font-weight: 500; color: ' + C.text + '">\u201c' + esc(p.quote) + '\u201d</blockquote>' : '') + '</article>';
      }).join('') + '</div>';
    },
    flow: function (b) {
      var steps = b.steps.map(function (s, i) {
        return '<li style="flex: 0 0 auto; width: 150px; min-height: 120px; padding: 14px; border-radius: 14px; background: ' + (s.tag ? 'rgba(181,124,245,.16)' : 'rgba(255,138,91,.12)') + '; border: 1px solid ' + (s.tag ? 'rgba(181,124,245,.5)' : 'rgba(255,138,91,.4)') + '; display: flex; flex-direction: column; gap: 8px">' +
          '<span class="mono" style="font-size: 11px; color: ' + C.muted + '">' + (i + 1 < 10 ? '0' : '') + (i + 1) + (s.tag ? ' · ' + esc(s.tag).toUpperCase() : '') + '</span><span style="font-size: 14px; line-height: 1.45; color: ' + C.text + '">' + esc(s.t) + '</span></li>';
      }).join('<li aria-hidden="true" style="flex: none; align-self: center; color: ' + C.muted + '">→</li>');
      var branches = b.branches.map(function (br) {
        return '<div style="padding: 16px; border-radius: 14px; background: rgba(60,207,140,.1); border: 1px solid rgba(60,207,140,.4); display: flex; flex-direction: column; gap: 8px"><strong style="font-size: 15px; color: ' + C.text + '">' + esc(br.title) + '</strong>' + list(br.points, '#3CCF8C') + '</div>';
      }).join('');
      return '<div style="display: flex; flex-direction: column; gap: 18px">' + '<h3 class="disp" style="' + H3 + '; color: ' + C.lime + '">' + esc(b.title) + '</h3>' +
        '<p style="' + P + '"><strong style="color: ' + C.text + '">Goal:</strong> ' + esc(b.goal) + '</p>' +
        '<div style="overflow-x: auto; padding-bottom: 8px"><ol style="margin: 0; padding: 0; list-style: none; display: flex; gap: 8px; width: max-content">' + steps + '</ol></div>' +
        '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 12px">' + branches + '</div>' +
        (b.note ? '<p style="margin: 0; font-size: 15px; font-style: italic; color: ' + C.lime + '">' + esc(b.note) + '</p>' : '') + '</div>';
    }
  };
  R.table = function (b) {
    var head = '<tr>' + b.cols.map(function (c) { return '<th scope="col" style="text-align: left; padding: 12px 14px; font-size: 12px; letter-spacing: .08em; color: ' + C.muted + '; font-weight: 600; border-bottom: 1px solid ' + C.line + '; white-space: nowrap">' + esc(c.toUpperCase()) + '</th>'; }).join('') + '</tr>';
    var rows = b.rows.map(function (r) {
      return '<tr>' + r.map(function (v, i) {
        var done = !b.plain && i === r.length - 1;
        var cell = done ? '<span style="display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; background: ' + (v === 'Completed' ? 'rgba(200,242,92,.16); color: #C8F25C' : 'rgba(255,181,71,.16); color: #FFB547') + '">' + esc(v) + '</span>' : esc(v);
        return '<td style="padding: 11px 14px; font-size: 14px; line-height: 1.45; color: ' + (i === 1 ? C.text : C.body) + '; border-bottom: 1px solid rgba(255,255,255,.06); vertical-align: top' + (i !== 1 && !b.plain ? '; white-space: nowrap' : '') + '">' + cell + '</td>';
      }).join('') + '</tr>';
    }).join('');
    return '<figure style="margin: 0; display: flex; flex-direction: column; gap: 10px"><div style="overflow-x: auto; border-radius: 18px; border: 1px solid ' + C.line + '; background: ' + C.card + '"><table style="width: 100%; border-collapse: collapse; min-width: 720px"><thead>' + head + '</thead><tbody>' + rows + '</tbody></table></div>' +
      (b.caption ? '<figcaption class="mono" style="font-size: 12px; letter-spacing: .08em; color: ' + C.muted + '">' + esc(b.caption) + '</figcaption>' : '') + '</figure>';
  };
  function storyHTML(story, base) {
    return (story || []).map(function (b) { return R[b.type] ? R[b.type](b, base) : ''; }).join('');
  }
  root.storyHTML = storyHTML;
  if (typeof module !== 'undefined') module.exports = storyHTML;
})(typeof window !== 'undefined' ? window : this);
