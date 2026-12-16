# Which way should an order number read?

Open `lab/index.html` in your browser. Switch from English to Arabic to French, then expand the price breakdown. It works offline.

The receipt follows the reading direction of the chosen language. The order code stays **MA-042** in every view. An isolated span keeps its letters, hyphen and digits together even inside an Arabic line.

```html
<bdi dir="ltr">MA-042</bdi>
```

[The renderer](./receipt.js) sets both `lang` and `dir` on the document. The [stylesheet](./receipt.css) uses logical alignment so the table reflects the text direction without a second layout.

```css
th, td { text-align: start; }
tr > :last-child { text-align: end; }
[dir="rtl"] summary svg { transform: scaleX(-1); }
details[open] summary svg { transform: rotate(90deg); }
```

The closed arrow faces the reading direction. The open arrow points down in every language. Prices use integer centimes for arithmetic and `Intl.NumberFormat` for display.

Run `node --test lab` from the repository root with Node.js 24. The tests check direction changes, localized amounts and unsupported language codes.
