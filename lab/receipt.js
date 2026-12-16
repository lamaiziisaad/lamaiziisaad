'use strict';

const locales = {
  en: {
    dir: 'ltr', language: 'Language', order: 'Order', title: 'Receipt',
    item: 'Item', quantity: 'Qty', amount: 'Amount', total: 'Total',
    bread: 'Round bread', mint: 'Fresh mint', breakdown: 'Price breakdown'
  },
  fr: {
    dir: 'ltr', language: 'Langue', order: 'Commande', title: 'Reçu',
    item: 'Article', quantity: 'Qté', amount: 'Montant', total: 'Total',
    bread: 'Pain rond', mint: 'Menthe fraîche', breakdown: 'Détail des prix'
  },
  ar: {
    dir: 'rtl', language: 'اللغة', order: 'الطلب', title: 'الإيصال',
    item: 'المنتج', quantity: 'الكمية', amount: 'المبلغ', total: 'المجموع',
    bread: 'خبز دائري', mint: 'نعناع طازج', breakdown: 'تفاصيل الأسعار'
  }
};

const items = [
  { key: 'bread', count: 3, cents: 150 },
  { key: 'mint', count: 2, cents: 200 }
];

function receipt(locale) {
  if (!Object.hasOwn(locales, locale)) throw new RangeError('Unsupported language');
  const copy = locales[locale];
  const decimal = new Intl.NumberFormat(locale === 'ar' ? 'ar-MA' : locale, {
    numberingSystem: 'latn', minimumFractionDigits: 2, maximumFractionDigits: 2
  });
  const price = cents => decimal.format(cents / 100) + '\u00a0MAD';
  const rows = items.map(({ key, count, cents }) => ({
    name: copy[key], count, unit: price(cents), amount: price(count * cents)
  }));
  const total = items.reduce((sum, item) => sum + item.count * item.cents, 0);
  return { copy, rows, total: price(total) };
}

function render(locale) {
  const { copy, rows, total } = receipt(locale);
  document.documentElement.lang = locale;
  document.documentElement.dir = copy.dir;
  document.title = copy.title;
  for (const label of document.querySelectorAll('[data-copy]')) {
    label.textContent = copy[label.dataset.copy];
  }

  const body = document.querySelector('#items');
  const breakdown = document.querySelector('#breakdown');
  body.replaceChildren();
  breakdown.replaceChildren();
  for (const { name, count, unit, amount } of rows) {
    const row = body.insertRow();
    const heading = document.createElement('th');
    heading.scope = 'row';
    heading.textContent = name;
    row.append(heading);
    row.insertCell().textContent = count;
    row.insertCell().append(isolate(amount));

    const term = document.createElement('dt');
    const value = document.createElement('dd');
    term.textContent = name;
    value.append(isolate(count + ' × ' + unit));
    breakdown.append(term, value);
  }
  document.querySelector('#total').textContent = total;
}

function isolate(value) {
  const text = document.createElement('bdi');
  text.dir = 'ltr';
  text.textContent = value;
  return text;
}

if (typeof module !== 'undefined') module.exports = { receipt };
if (typeof document !== 'undefined') {
  const options = document.querySelector('fieldset');
  options.addEventListener('change', event => render(event.target.value));
  render(options.querySelector(':checked').value);
}
