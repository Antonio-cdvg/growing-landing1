
# Growing Landing

## О проекте

Growing Landing - учебный проект сайта-портфолио, созданный в рамках лабораторных работ по веб-разработке.
[text](https://antonio-cdvg.github.io/growing-landing1/)

## Используемые технологии

 HTML5
 CSS3
 JavaScript
 Git
 GitHub

## Возможности

1 Поиск проектов по названию, описанию и технологиям.
2 Фильтрация и сортировка проектов.
3 Форма обратной связи.
4 Проверка правильности введённых данных.
5 Маска телефонного номера Кыргызстана (+996).
6 Счётчик символов сообщения.
7 Интерактивные карточки услуг.

## Как запустить проект

1. Скачайте или клонируйте репозиторий.
2. Откройте папку Growing-Landing.
3. Откройте файл index.html в браузере.

## Автор

Муладжанов Тимур
Группа ПИ 2-26
## GitHub Программа для коммитов и внесение изменений
git add .
git commit -m "Описание изменений"
git push origin main

git init
git add .
git commit -m "Первый коммит"
git branch -M main
git remote add origin ССЫЛКА_НА_GITHUB
git push -u origin main
cd Growing-Landing

git add .
git commit -m "Добавил лабораторную №15"
git push -u origin lab15-from-14


# Growing Landing — лабораторная работа №15



Учебный сайт-портфолио. Лабораторная №15 добавляет локальные JSON-данные, Fetch API, ES Modules, обработку состояний загрузки, раздел Blog и тестирование REST API.

## Технологии

- HTML5
- CSS3
- Vanilla JavaScript (ES Modules)
- Fetch API, JSON, Promise
- JSONPlaceholder
- GitHub Pages

## Функциональность

- Поиск, фильтрация, сортировка и избранное проектов.
- Загрузка проектов, услуг и отзывов из `data/*.json`.
- Состояния загрузки, ошибки, пустого результата и повторной загрузки.
- Переключение темы, FAQ и слайдер отзывов.
- Контактная форма с проверкой данных, маской телефона Кыргызстана и черновиком.
- Blog: публикации, поиск, фильтр по автору, кнопка «Показать ещё» и комментарии.
- Демонстрация GET, POST, PUT, PATCH и DELETE.
- Сохранён предыдущий функционал проекта.

## Запуск

Откройте папку проекта в VS Code и запустите `index.html` через расширение **Live Server**.

Не открывайте сайт через `file://`, так как Fetch API и ES Modules требуют HTTP-сервера.

## Структура

- `index.html` — разметка.
- `style.css` — стили.
- `js/` — JavaScript-модули: `api`, `content`, `projects`, `services`, `reviews`, `theme`, `faq`, `form`, `storage`, `blog`, `api-demo`, `legacy` и `main`.
- `data/` — локальные JSON-файлы.
- `images/` — изображения проектов.

## Публикация

Загрузите файлы в существующий репозиторий GitHub.

В настройках репозитория откройте **Settings → Pages**, выберите **Deploy from a branch**, ветку `main` и папку `/ (root)`, затем нажмите **Save**.

После успешной сборки GitHub Pages покажет публичную ссылку.

## Автор

Муладжанов Тимур  
Группа ПИ 2-26

https://antonio-cdvg.github.io/growing-landing1/