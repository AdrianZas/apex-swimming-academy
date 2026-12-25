'use strict';

// The coach's WhatsApp number, digits only with country code. It also stands in the two tel: links above.
const PHONE = '94775819267';

const T = {
  si: {
    hi: 'ආයුබෝවන්! පිහිනුම් පන්තියක් ගැන දැනගන්න කැමතියි.',
    who: {child: 'පන්තිය මගේ දරුවාට.', self: 'පන්තිය මට.', group: 'පන්තිය කාන්තා කණ්ඩායමකට.', private: 'පුද්ගලික පන්තියක් කැමතියි (උපරිම දෙන්නයි).'},
    can: {no: 'තවම පිහිනන්න බැහැ.', bit: 'ටිකක් පිහිනන්න පුළුවන්.', yes: 'හොඳින් පිහිනන්න පුළුවන්.'},
    at: {b: 'ඉන්නේ බලපිටියේ.', a: 'ඉන්නේ අම්බලන්ගොඩ.', o: 'ඉන්නේ වෙනත් ප්‍රදේශයක.'},
    bye: 'ඊළඟ පන්තිය පටන් ගන්නේ කවදාද?'
  },
  en: {
    hi: 'Hello! I would like to know about swimming lessons.',
    who: {child: 'They are for my child.', self: 'They are for me.', group: 'They are for a group of women.', private: 'I would like a private class (two people at most).'},
    can: {no: 'No swimming yet.', bit: 'Can swim a little.', yes: 'Can swim quite well.'},
    at: {b: 'We are in Balapitiya.', a: 'We are in Ambalangoda.', o: 'We live outside Balapitiya and Ambalangoda.'},
    bye: 'When does the next course start?'
  }
};
const root = document.documentElement, $ = id => document.getElementById(id), form = $('ask');

function draw() {
  const t = T[root.dataset.lang], f = new FormData(form);
  const text = [t.hi, t.who[f.get('who')], t.can[f.get('can')], t.at[f.get('at')], t.bye].join('\n');
  $('msg').textContent = text;
  $('send').href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text);
}
function speak(l) {
  root.dataset.lang = root.lang = l;
  for (const k of ['si', 'en']) $('to-' + k).setAttribute('aria-pressed', k === l);
  try { localStorage.setItem('apex-lang', l); } catch {}
  draw();
}
$('to-si').onclick = () => speak('si');
$('to-en').onclick = () => speak('en');
form.onchange = draw;
for (const a of document.querySelectorAll('[data-who]')) a.addEventListener('click', () => { $('who-' + a.dataset.who).checked = true; draw(); });
let saved; try { saved = localStorage.getItem('apex-lang'); } catch {}
speak(saved === 'en' ? 'en' : 'si');
