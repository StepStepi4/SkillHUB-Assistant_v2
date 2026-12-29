/* Щоденне попередження про зміну авторизації та перехід на оновлений SkillHUB */
(function () {
    'use strict';
    var NEW_APP_URL = 'https://stepstepi4.github.io/SkillHUB-Assistant_v2/Start.html';   // сторінка встановлення нової версії
    var LAST_DAY = '2027-01-13';                       // після цієї дати (з 14.01.2027) вікно більше не показуємо
    var KEY = 'skillhub_notice_auth_day';

    function today() {
        var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
        return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
    }
    function lsGet() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
    function lsSet(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

    function css() {
        var s = document.createElement('style');
        s.textContent =
            '#authNotice{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.55);opacity:0;transition:opacity .25s ease;-webkit-overflow-scrolling:touch}' +
            '#authNotice.show{opacity:1}' +
            '#authNotice .an-card{width:100%;max-width:560px;max-height:92vh;overflow-y:auto;background:var(--card-bg,#fff);color:var(--text-main,#000);border-radius:24px 24px 0 0;padding:22px 20px calc(20px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px rgba(0,0,0,.25);transform:translateY(24px);transition:transform .25s ease}' +
            '#authNotice.show .an-card{transform:none}' +
            '@media(min-width:600px){#authNotice{align-items:center}#authNotice .an-card{border-radius:24px}}' +
            '#authNotice h2{margin:0 0 12px;font-size:19px;line-height:1.25;font-weight:800}' +
            '#authNotice p{margin:0 0 12px;font-size:15px;line-height:1.5}' +
            '#authNotice ol{margin:0 0 12px;padding-left:20px;font-size:15px;line-height:1.5}' +
            '#authNotice ol li{margin-bottom:8px}' +
            '#authNotice .an-install{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;box-sizing:border-box;margin-top:16px;padding:12px 16px;border:0;border-radius:16px;background:var(--rozetka-green-dark,#00a046);color:#fff;font:inherit;font-size:16px;font-weight:800;text-decoration:none;cursor:pointer}' +
            '#authNotice .an-install img{width:34px;height:34px;border-radius:9px;flex-shrink:0;object-fit:cover}' +
            '#authNotice .an-close{display:block;width:100%;margin-top:10px;padding:12px;border:1.5px solid var(--border,rgba(128,128,128,.4));border-radius:16px;background:transparent;color:var(--text-main,#000);font:inherit;font-size:15px;font-weight:700;cursor:pointer}';
        document.head.appendChild(s);
    }

    function close() {
        var el = document.getElementById('authNotice'); if (!el) return;
        lsSet(today());
        el.classList.remove('show');
        setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); document.body.style.overflow = ''; }, 260);
    }

    function show() {
        if (document.getElementById('authNotice')) return;
        css();
        var el = document.createElement('div');
        el.id = 'authNotice';
        el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
        el.innerHTML =
            '<div class="an-card">' +
            '<h2>⚠️ Зміна авторизації з 14.01.2027</h2>' +
            '<p>З 14.01.2027 року в цьому додатку буде змінено авторизацію. Співробітник авторизуватиметься через телеграм бот, який надаватиме доступ лише співробітникам Харківського регіону, тобто тим, хто присутній в нашій регіональній групі послуг.</p>' +
            '<p>Безумовно тебе чекатиме багато цікавих змін і нововведень 🆕</p>' +
            '<p>Отож є 2 варіанта користування додатком і надалі:</p>' +
            '<ol>' +
            '<li>Залишитись в цій версії додатку і не перевстановлювати, тоді ти отримаєш вікно авторизації і через бот зможеш отримати токен для входу в додаток.</li>' +
            '<li>Встановити нову версію додатка і вже зараз користуватись новим функціоналом, для цього тобі потрібно натиснути кнопку нижче і далі слідкувати за інструкцією.</li>' +
            '</ol>' +
            '<p>Все для того, щоб тобі було якомога легше продавати і більше заробляти 😉</p>' +
            '<a class="an-install" href="' + NEW_APP_URL + '" target="_blank" rel="noopener"><img src="assets/brand/icon-192.png" alt=""><span>Встановити оновлений SkillHUB</span></a>' +
            '<button type="button" class="an-close" id="authNoticeClose">Нагадати завтра</button>' +
            '</div>';
        document.body.appendChild(el);
        document.body.style.overflow = 'hidden';
        requestAnimationFrame(function () { el.classList.add('show'); });
        document.getElementById('authNoticeClose').addEventListener('click', close);
        el.querySelector('.an-install').addEventListener('click', function () { lsSet(today()); });
    }

    function run() {
        var t = today();
        if (t > LAST_DAY || lsGet() === t) return;
        setTimeout(show, 600);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
