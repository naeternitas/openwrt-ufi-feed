'use strict';
'require view';
'require form';

return view.extend({
	render: function() {
		var m, s, o, hours = [];
		for (var h = 0; h < 24; h++)
			hours.push(('0' + h).slice(-2) + ':00');

		m = new form.Map('ufi-lcd', 'Экран UFI',
			'Кнопка питания: короткое нажатие листает экраны вперёд, два быстрых — назад, ' +
			'удержание 3 секунды выключает роутер (на зарядке — перезагружает). Изменения применяются сразу.');
		s = m.section(form.NamedSection, 'main', 'lcd');
		s.anonymous = true;
		s.tab('look', 'Вид');
		s.tab('pages', 'Экраны');
		s.tab('panel', 'Панель');
		s.tab('air', 'Воздух');

		/* --- Вид --- */
		o = s.taboption('look', form.Flag, 'enabled', 'Экран включён', 'Если выключить, вернётся штатный экран прошивки.');
		o.default = '1';
		o.rmempty = false;

		o = s.taboption('look', form.ListValue, 'theme', 'Тема');
		o.value('light', 'Светлая (кремовая)');
		o.value('dark', 'Тёмная');
		o.value('auto', 'Авто: тёмная ночью');
		o.default = 'light';

		o = s.taboption('look', form.ListValue, 'dark_from', 'Тёмная с');
		hours.forEach(function(t, i) { o.value(String(i), t); });
		o.default = '20';
		o.depends('theme', 'auto');

		o = s.taboption('look', form.ListValue, 'dark_to', 'Тёмная до');
		hours.forEach(function(t, i) { o.value(String(i), t); });
		o.default = '7';
		o.depends('theme', 'auto');

		o = s.taboption('look', form.Value, 'brightness', 'Яркость (1–8)');
		o.datatype = 'range(1,8)';
		o.placeholder = '8';

		o = s.taboption('look', form.Value, 'sleep', 'Гасить через, секунд', '0 — не гасить.');
		o.datatype = 'range(0,3600)';
		o.placeholder = '15';

		/* --- Экраны --- */
		o = s.taboption('pages', form.MultiValue, 'pages', 'Какие экраны показывать',
			'Экран «QR-код Wi-Fi» показывает пароль сети любому, кто видит дисплей. GPS включает приёмник модема только пока страница открыта.');
		o.value('clock', 'Часы и состояние');
		o.value('network', 'Мобильная сеть');
		o.value('phone', 'Телефон: VoLTE и SMS');
		o.value('address', 'Адреса и батарея');
		o.value('system', 'Система');
		o.value('wifi', 'QR-код Wi-Fi');
		o.value('air', 'Качество воздуха');
		o.value('cell', 'Вышка');
		o.value('signal', 'Сигнал LTE');
		o.value('gps', 'GPS (выключена по умолчанию)');

		o = s.taboption('pages', form.ListValue, 'start_page', 'Первая страница после пробуждения',
			'С какой страницы начинается показ, когда экран включается. Страница должна быть в списке выше.');
		o.value('', 'Где остановились');
		o.value('clock', 'Часы и состояние');
		o.value('network', 'Мобильная сеть');
		o.value('phone', 'Телефон: VoLTE и SMS');
		o.value('address', 'Адреса и батарея');
		o.value('system', 'Система');
		o.value('wifi', 'QR-код Wi-Fi');
		o.default = '';

		/* --- Панель --- */
		o = s.taboption('panel', form.ListValue, 'colour_order', 'Порядок цветов',
			'У HM-MIFIB-V18 — RGB. Проверка: остановите экран и запустите <code>ufi-lcd --colortest</code> ' +
			'(красный, зелёный, синий, белый, чёрный по 2 секунды).');
		o.value('rgb', 'RGB');
		o.value('bgr', 'BGR');
		o.default = 'rgb';

		o = s.taboption('panel', form.Flag, 'invert', 'Инверсия цветов',
			'Включите, если белое выглядит чёрным. У HM-MIFIB-V18 включена.');
		o.default = '1';
		o.rmempty = false;

		/* --- Воздух --- */
		o = s.taboption('air', form.Value, 'city', 'Город (латиницей)', 'Подпись на экране качества воздуха.');
		o = s.taboption('air', form.Value, 'latitude', 'Широта');
		o.datatype = 'and(float,range(-90,90))';
		o = s.taboption('air', form.Value, 'longitude', 'Долгота');
		o.datatype = 'and(float,range(-180,180))';

		return m.render();
	}
});
