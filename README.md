# PDF.js Custom Viewer — "На середину"

Просмотрщик PDF на базе [pdf.js](https://github.com/mozilla/pdf.js) с кнопкой **«На середину»** в тулбаре — переводит на страницу ровно посередине документа.

## Как запустить

Вьюер собран из ES-модулей, поэтому открыть `index.html` двойным кликом (`file://`) нельзя — нужен локальный HTTP-сервер:

```bash
npm install
npm run dev
```

Откроется `http://localhost:8080`, `index.html` перенаправит на вьюер (`web/viewer.html`).

Без npm подойдёт любой статический сервер, например `python3 -m http.server 8080`, затем открыть `http://localhost:8080/web/viewer.html`.

## Какой PDF используется

`web/compressed.tracemonkey-pldi-09.pdf` — демонстрационный файл из репозитория pdf.js (14 страниц), подставлен как документ по умолчанию.

## Архитектура

Сборка pdf.js (`build/`, `web/viewer.mjs`) не изменена. Кастомизация вынесена в два файла:

- **`web/viewer.html`** — в разметку тулбара добавлена кнопка `#jumpToMiddleButton` рядом с полем номера страницы.
- **`web/custom.js`** — после инициализации `PDFViewerApplication` вычисляет номер средней страницы (`Math.ceil(pagesCount / 2)`) и по клику переводит на неё через `app.pdfViewer.currentPageNumber`; отключает кнопку для пустого/однострничного документа и пересчитывает состояние при загрузке нового PDF.
- **`web/custom.css`** — стили кнопки в едином стиле с тулбаром pdf.js.
