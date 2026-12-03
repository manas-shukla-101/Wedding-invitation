(function () {
	var cfg = window.WI_COUPLE_CONFIG;
	if (!cfg || !cfg.customized) {
		try {
			var local = localStorage.getItem('wi_couple_profile');
			if (local) {
				var parsed = JSON.parse(local);
				if (parsed && parsed.customized) cfg = parsed;
			}
		} catch (e) {}
	}
	if (!cfg || !cfg.customized) return;

	var groom = (cfg.groomName || '').trim();
	var bride = (cfg.brideName || '').trim();
	var gFather = (cfg.groomFather || '').trim();
	var gMother = (cfg.groomMother || '').trim();
	var bFather = (cfg.brideFather || '').trim();
	var bMother = (cfg.brideMother || '').trim();
	var initials = (cfg.initials || '').trim();
	var hashtag = (cfg.hashtag || '').trim();
	var wDateIso = (cfg.weddingDateIso || '').trim();
	var wDateText = (cfg.weddingDateText || '').trim();
	var wTime = (cfg.weddingTime || '').trim();
	var venueName = (cfg.venueName || '').trim();
	var venueAddr = (cfg.venueAddress || '').trim();

	var gFirst = groom ? groom.split(/\s+/)[0] : '';
	var bFirst = bride ? bride.split(/\s+/)[0] : '';
	var groomParents = [gFather, gMother].filter(Boolean).join(' & ');
	var brideParents = [bFather, bMother].filter(Boolean).join(' & ');

	
	if (groom && bride) {
		document.title = groom + ' & ' + bride + ' — Wedding Invitation';
	}

	
	var pairs = [];
	if (groom && bride) {
		pairs.push(['Aarav & Ananya', groom + ' & ' + bride]);
		pairs.push(['Prakash & Simran', groom + ' & ' + bride]);
		pairs.push(['Kapil & Sapna', groom + ' & ' + bride]);
	}
	if (groom) {
		pairs.push(['Aarav Sharma', groom]);
		pairs.push(['Prakash Sharma', groom]);
		pairs.push(['Kapil Sharma', groom]);
	}
	if (bride) {
		pairs.push(['Ananya Mehta', bride]);
		pairs.push(['Simran Mehta', bride]);
		pairs.push(['Sapna Sharma', bride]);
	}
	if (gFirst) {
		pairs.push(['Aarav', gFirst]);
		pairs.push(['Prakash', gFirst]);
	}
	if (bFirst) {
		pairs.push(['Ananya', bFirst]);
		pairs.push(['Simran', bFirst]);
	}
	if (groomParents) {
		pairs.push(['Son of Mr. Deepak Sharma & Mrs. Poonam Sharma', 'Son of ' + groomParents]);
		pairs.push(['Mr. Deepak Sharma & Mrs. Poonam Sharma', groomParents]);
	}
	if (brideParents) {
		pairs.push(['Daughter of Mr. Pankaj Sharma & Mrs. Divya Sharma', 'Daughter of ' + brideParents]);
		pairs.push(['Mr. Pankaj Sharma & Mrs. Divya Sharma', brideParents]);
	}
	if (initials) {
		pairs.push(['A & A', initials]);
		pairs.push(['P & S', initials]);
		pairs.push(['K & S', initials]);
	}
	if (hashtag) {
		pairs.push(['#ForeverTogether', hashtag]);
		pairs.push(['#Aarav&Ananya', hashtag]);
	}
	if (wDateText) {
		pairs.push(['Sunday | 21st Feb 2027', wDateText]);
		pairs.push(['21st Feb 2027', wDateText]);
		pairs.push(['Mon, 15 Feb 2027', wDateText]);
		pairs.push(['Tue, 16 Feb 2027', wDateText]);
		pairs.push(['February 9, 2027', wDateText]);
		pairs.push(['25th December 2026', wDateText]);
	}
	if (wTime) {
		pairs.push(['7:00 PM', wTime]);
	}
	if (venueName) {
		pairs.push(['Suryagarh Palace, Jaisalmer', venueName]);
		pairs.push(['Suryagarh Palace', venueName]);
		pairs.push(['Telungu Palayam Rd, Jayaram Nagar, Selvapuram North', venueName]);
	}
	if (venueAddr) {
		pairs.push(['Kahala Phata, Sam Road, Jaisalmer, Rajasthan 345001, India', venueAddr]);
	}

	function applyNow() {
		var main = document.querySelector('main') || document.body;
		var walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
			acceptNode: function (node) {
				var p = node.parentNode;
				if (!p) return NodeFilter.FILTER_REJECT;
				var tag = p.nodeName;
				if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'SVG') return NodeFilter.FILTER_REJECT;
				if (p.closest && (p.closest('.im-lang-switcher') || p.closest('svg'))) return NodeFilter.FILTER_REJECT;
				if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
				return NodeFilter.FILTER_ACCEPT;
			}
		});
		var nodes = [], n;
		while ((n = walker.nextNode())) nodes.push(n);

		nodes.forEach(function (node) {
			var txt = node.nodeValue;
			var normalized = txt.replace(/\s+/g, ' ');
			var changed = false;
			for (var i = 0; i < pairs.length; i++) {
				var oldStr = pairs[i][0];
				var newStr = pairs[i][1];
				if (normalized.indexOf(oldStr) !== -1) {
					normalized = normalized.split(oldStr).join(newStr);
					changed = true;
				}
			}
			if (changed) {
				node.nodeValue = normalized;
			}
		});

		
		if (wDateIso) {
			var time24 = (cfg.weddingTime24 || '19:00');
			var isoTarget = wDateIso + 'T' + time24;
			document.querySelectorAll('[data-countdown]').forEach(function (el) {
				el.setAttribute('data-countdown', isoTarget);
			});
			
			try {
				var dt = new Date(wDateIso + 'T12:00:00');
				if (!isNaN(dt.getTime())) {
					var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
					var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
					var shortM = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
					document.querySelectorAll('.im-gold-scratch__day-name').forEach(function (e) { e.textContent = days[dt.getDay()]; });
					document.querySelectorAll('.im-gold-scratch__date-num').forEach(function (e) { e.textContent = String(dt.getDate()); });
					document.querySelectorAll('.im-gold-scratch__month-year').forEach(function (e) { e.textContent = months[dt.getMonth()] + ' ' + dt.getFullYear(); });
					document.querySelectorAll('[data-slot-day], .im-slot-reveal__val--day').forEach(function (e) { e.textContent = String(dt.getDate()).padStart(2, '0'); });
					document.querySelectorAll('[data-slot-month], .im-slot-reveal__val--month').forEach(function (e) { e.textContent = shortM[dt.getMonth()]; });
					document.querySelectorAll('[data-slot-year], .im-slot-reveal__val--year').forEach(function (e) { e.textContent = String(dt.getFullYear()); });
				}
			} catch (e) {}
		}

		
		if (groom && bride && wDateIso) {
			var ymd = wDateIso.replace(/-/g, '');
			var calUrl = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
				encodeURIComponent(groom + ' & ' + bride + ' Wedding') +
				'&details=' + encodeURIComponent('Join us to celebrate the wedding of ' + groom + ' & ' + bride + '.') +
				'&location=' + encodeURIComponent(venueName || venueAddr || '') +
				'&ctz=Asia/Kolkata&dates=' + ymd + 'T190000/' + ymd + 'T230000';
			document.querySelectorAll('.im-banner-cal-btn').forEach(function (a) {
				a.setAttribute('href', calUrl);
			});
		}

		
		if (cfg.events && Array.isArray(cfg.events)) {
			var eventTitles = ['Haldi', 'Mehndi', 'Sangeet', 'Wedding', 'Reception'];
			var cards = document.querySelectorAll('.im-flipcal__page--right, .im-events-arch__card, .im-route__card, .im-banana-leaf__card, .im-event-poster__card, .im-event-stack__card, .im-events-grid__card, .im-events-lr__card');
			cards.forEach(function (card) {
				var txt = card.textContent || '';
				cfg.events.forEach(function (ev, idx) {
					var label = eventTitles[idx];
					if (!label || txt.indexOf(label) === -1) return;
					if (ev.date) {
						card.querySelectorAll('.im-flipcal__date, .im-events-arch__date, .im-route__date, .im-event-poster__date, .im-event-stack__date, .im-events-grid__date, .im-events-lr__date').forEach(function (el) { el.textContent = ev.date; });
					}
					if (ev.time) {
						card.querySelectorAll('.im-flipcal__time, .im-events-arch__time, .im-route__time, .im-event-poster__time, .im-event-stack__time, .im-events-grid__time, .im-events-lr__time').forEach(function (el) { el.textContent = ev.time; });
					}
					if (ev.venue) {
						card.querySelectorAll('.im-flipcal__venue, .im-events-arch__venue, .im-route__venue, .im-event-poster__venue, .im-event-stack__venue, .im-events-grid__venue, .im-events-lr__venue').forEach(function (el) { el.textContent = ev.venue; });
					}
					if (ev.dress) {
						card.querySelectorAll('.im-banana-leaf__dress-val').forEach(function (el) { el.textContent = ev.dress; });
					}
				});
			});
		}

		
		if (venueName || venueAddr) {
			document.querySelectorAll('[data-im-guest-rsvp-map]').forEach(function (mEl) {
				try {
					var markers = JSON.parse(mEl.getAttribute('data-markers') || '[]');
					if (markers.length) {
						markers.forEach(function (mk) {
							mk.venue = venueName || mk.venue;
							mk.address = venueAddr || venueName || mk.address;
							if (venueName) mk.mapUrl = 'https://maps.google.com/?q=' + encodeURIComponent((venueName + ' ' + venueAddr).trim());
						});
						mEl.setAttribute('data-markers', JSON.stringify(markers));
					}
				} catch (e) {}
			});
		}

		
		var media = cfg.media || {};
		if (media.groomPhoto) {
			document.querySelectorAll('img[src*="groom"]').forEach(function (img) { img.src = media.groomPhoto; });
		}
		if (media.bridePhoto) {
			document.querySelectorAll('img[src*="bride"]').forEach(function (img) { img.src = media.bridePhoto; });
		}
		if (media.gallery && media.gallery.length) {
			var gImgs = document.querySelectorAll('img[src*="gallery"]');
			gImgs.forEach(function (img, idx) {
				var target = media.gallery[idx % media.gallery.length];
				if (target) img.src = target;
			});
		}
		if (media.song) {
			var aud = document.getElementById('bg-music') || document.querySelector('.im-music-toggle__audio');
			if (aud) { aud.src = media.song; aud.load(); }
		}
	}

	
	applyNow();
})();
