(function() {
    if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') return;

    var params = new URLSearchParams(location.search);
    if (params.get('owner') === '1') {
        try { localStorage.setItem('owner_visit', 'true'); } catch (e) {}
        return;
    }
    try {
        if (localStorage.getItem('owner_visit') === 'true') return;
    } catch (e) {}

    try {
        var last = parseInt(localStorage.getItem('notify_last') || '0', 10);
        if (Date.now() - last < 600000) return;
        localStorage.setItem('notify_last', String(Date.now()));
    } catch (e) {}

    var TOKEN = '8865239672:AAEhtPo29dJwUEdyaqRVXVANXThACyAXXUw';
    var CHAT_ID = '6970477901';

    var ua = navigator.userAgent;
    var device = /iPad|Tablet/i.test(ua) ? '태블릿'
               : /Mobi|Android|iPhone/i.test(ua) ? '모바일'
               : 'PC';

    fetch('https://ipapi.co/json/')
        .then(function(r) { return r.json(); })
        .catch(function() { return {}; })
        .then(function(geo) {
            var msg = [
                '👀 새 방문자',
                '🌐 ' + (geo.country_name || '?') + ' / ' + (geo.region || '?') + ' / ' + (geo.city || '?'),
                '📱 ' + device
            ].join('\n');

            return fetch('https://api.telegram.org/bot' + TOKEN + '/sendMessage', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chat_id: CHAT_ID, text: msg }),
                keepalive: true
            });
        })
        .catch(function() {});
})();
