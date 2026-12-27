# CinemaHub. Финальный аудит SFT6311

Объект проверки — локальная ветка `feature/practical-requirements` с изменениями задач №17–24. Критерии сверены с оригиналами `SFT6311 Final project assignment 1.docx` и `Требования_к_финальному_проекту_6703.docx`. Снимки относятся к последней локальной версии. Итоговые проверки записаны в [PROGRESS.md](../PROGRESS.md).

## Требования лектора F1–F12

| Пункт | Статус и доказательство | Как показать |
| --- | --- | --- |
| F1. Минимум восемь переиспользуемых компонентов | Выполнено. JSX, деструктуризация props и композиция в `App`, `Container`, `MovieCatalog`, `MovieCard`, `Poster`, `Badge`, `Button`, `Navigation`, `Modal` и других компонентах. [App](../src/App.jsx), [Container](../src/components/Container.jsx), [MovieCard](../src/components/MovieCard.jsx) | Показать одну карточку в каталоге и избранном, затем открыть `Container` с `children` |
| F2. Интерактивность и useState | Частично при буквальном чтении. Все четыре пользовательских действия реализованы. Поиск, жанр и сортировка читаются через `useSearchParams` по пункту 2.5 практики. Избранное обновляется иммутабельно через `useState` в провайдере. Диалог и раскрытие жанров также используют `useState`. [MovieCatalog](../src/components/MovieCatalog.jsx), [FavoritesContext](../src/context/FavoritesContext.jsx), [CategoryFilter](../src/components/CategoryFilter.jsx) | Изменить поиск и жанр, показать URL и открыть быстрый просмотр. Объяснить единственный источник состояния фильтров |
| F3. Эффекты и очистка | Выполнено. Загрузка при смене параметров, отмена запроса, очистка подписок и обновление заголовка вкладки. [useFetch](../src/hooks/useFetch.js), [ThemeContext](../src/context/ThemeContext.jsx), [useDocumentTitle](../src/hooks/useDocumentTitle.js) | Открыть детали, показать загрузку и название вкладки, объяснить `AbortController` |
| F4. Глобальное состояние | Выполнено. Три отдельных контекста с хуками-обёртками, включая восстановление данных браузера. [ThemeContext](../src/context/ThemeContext.jsx), [FavoritesContext](../src/context/FavoritesContext.jsx), [AuthContext](../src/context/AuthContext.jsx) | Добавить фильм, сменить тему, перейти в профиль и перезагрузить |
| F5. React Router | Выполнено. Шесть именованных маршрутов и экран 404. Есть меню, динамический ID, прямые входы, защита профиля и переходы после действий. [main](../src/main.jsx), [App](../src/App.jsx), [ProtectedRoute](../src/components/ProtectedRoute.jsx) | Открыть `/movie/:id`, `/profile` гостем и произвольный адрес |
| F6. Управляемая форма | Выполнено. `value` и `checked`, ошибки, блокировка отправки, сброс и подтверждение успеха. [RegisterForm](../src/components/RegisterForm.jsx), [validateRegistration](../src/components/validateRegistration.js) | Ввести неверную почту, исправить её, заполнить остальные поля, перейти в профиль |
| F7. REST API | Выполнено. Публичные запросы списка и деталей. Есть состояния загрузки, ошибки и повтор, пустой список и неизвестный фильм. [movies](../src/api/movies.js), [MovieCatalog](../src/components/MovieCatalog.jsx), [MovieDetailsPage](../src/pages/MovieDetailsPage.jsx) | Показать запросы `/films` и `/films/:id` в Network и пустой результат поиска |
| F8. Переиспользуемый хук | Выполнено. `useFetch` используется для двух запросов, `useDocumentTitle` для нескольких маршрутов. [useFetch](../src/hooks/useFetch.js), [MovieCatalog](../src/components/MovieCatalog.jsx), [MovieDetailsPage](../src/pages/MovieDetailsPage.jsx) | Сопоставить вызовы `useFetch` в каталоге и деталях |
| F9. Не менее трёх оптимизаций | Выполнено. `useMemo` переиспользует отбор и жанры, `useCallback` стабилизирует обработчик, `React.memo` пропускает рендеры с прежними props, `lazy` и `Suspense` загружают три страницы отдельно. Замеры задач №8 и №21 исторические. [MovieCatalog](../src/components/MovieCatalog.jsx), [CategoryFilter](../src/components/CategoryFilter.jsx), [MovieCard](../src/components/MovieCard.jsx), [App](../src/App.jsx) | Объяснить, почему открытие диалога не требует повторного вычисления списка и рендера фильтра |
| F10. Составные компоненты | Выполнено. У быстрого просмотра общий контекст связывает заголовок и закрытие. [Modal](../src/components/Modal.jsx) | Показать JSX из Header, Body, Footer и Close, затем закрыть диалог по Escape |
| F11. Адаптивность | Выполнено. Семь маршрутов × три ширины × две темы без горизонтальной прокрутки. [styles.css](../src/styles.css), [PROGRESS.md](../PROGRESS.md) | Показать каталог на 360, 768 и 1280 px |
| F12. Доступность | Выполнено в проверенном объёме. Семантика, подписи, alt, видимый фокус, клавиатура и актуальные 14 аудитов Lighthouse по 100/100. Для баннера также оценён контраст текста на реальном фоне. [Poster](../src/components/Poster.jsx), [Modal](../src/components/Modal.jsx), [styles.css](../src/styles.css) | Открыть меню жанров клавиатурой и показать закрытие диалога с возвратом фокуса. Сверить оценки Lighthouse |

## Требования практики

| Пункт | Статус и доказательство | Как показать |
| --- | --- | --- |
| 1. Предметная область и чистый интерфейс | Частично. В активном приложении используются фильмы Studio Ghibli и сценарии каталога. Историческое лабораторное демо с учебными записями остаётся в репозитории, вне графа приложения и сборки. [movies](../src/api/movies.js), [StateDemo](../src/StateDemo.jsx) | Открыть путь от `main.jsx` до каталога и показать запросы API |
| 1. Адаптивность, состояния и доступность | Выполнено в проверенном объёме. Есть Loading, Empty, Error, Success, Disabled, Hover, Focus и 404. [MovieNotice](../src/components/MovieNotice.jsx), [RegisterForm](../src/components/RegisterForm.jsx), [styles.css](../src/styles.css) | Показать пустой поиск, ошибку формы, фокус и 404 |
| 2.1. Компоненты и props | Выполнено. Страницы, компоненты, хуки и контексты разнесены. [App](../src/App.jsx), [Container](../src/components/Container.jsx) | Показать передачу `children` и обработчика выбора жанра |
| 2.2. Интерактивность и состояние | Выполнено. Поиск, жанр и сортировка синхронизируются с URL по п. 2.5. Диалог, меню, форма и избранное используют React state. Списки используют стабильные ID или имена, обновления создают новые объекты и массивы. [MovieCatalog](../src/components/MovieCatalog.jsx), [CategoryFilter](../src/components/CategoryFilter.jsx), [RegisterForm](../src/components/RegisterForm.jsx), [FavoritesContext](../src/context/FavoritesContext.jsx) | Сменить жанр, открыть диалог, добавить фильм, показать ключи и функциональное обновление списка |
| 2.3. Эффекты | Выполнено. API, обработка состояний, `localStorage`, отмена запроса, очистка подписок и `document.title`. [useFetch](../src/hooks/useFetch.js), [useDocumentTitle](../src/hooks/useDocumentTitle.js), [ThemeContext](../src/context/ThemeContext.jsx) | Перезагрузить страницу и объяснить восстановление темы и cleanup |
| 2.4. Контексты | Выполнено. `useTheme`, `useFavorites` и `useAuth` оборачивают три контекста. [main](../src/main.jsx), [контексты](../src/context/) | Добавить фильм и показать счётчик в меню и профиле |
| 2.5. Маршрутизация | Выполнено. `BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, `useParams`, `useSearchParams`, `useNavigate`, `ProtectedRoute` и 404. [App](../src/App.jsx), [MovieDetailsPage](../src/pages/MovieDetailsPage.jsx), [ProtectedRoute](../src/components/ProtectedRoute.jsx), [RegisterForm](../src/components/RegisterForm.jsx) | Открыть ссылку с фильтрами, обновить страницу и показать вход гостя через профиль |
| 2.6. Форма и валидация | Выполнено. Текст, почта, пароль и checkbox управляются React. Работают ошибки, очистка и успех. [RegisterForm](../src/components/RegisterForm.jsx), [validateRegistration](../src/components/validateRegistration.js) | Показать проверку адреса, совпадение паролей, согласие и сброс |
| 2.7. Оптимизация | Выполнено. У выбора жанра стабильный обработчик и мемоизированный список жанров. Карточка обёрнута в `memo`. [MovieCatalog](../src/components/MovieCatalog.jsx), [CategoryFilter](../src/components/CategoryFilter.jsx), [MovieCard](../src/components/MovieCard.jsx) | Открыть быстрый просмотр и объяснить разницу между запомненным значением, ссылкой и пропуском рендера |
| 3. README, репозиторий и защита | Частично. README и инструкции подготовлены. Ветка осталась локальной. Устная защита и ответы оцениваются на сдаче. [README.md](../README.md) | Запустить проект и пройти план ниже |

## Готовность к сдаче и публикации

| Пункт | Статус |
| --- | --- |
| Стек, CSS, API, тесты | Выполнено. React 18, Vite, React Router 7, обычный CSS, Studio Ghibli API и 43 теста в 10 файлах. Есть unit, component и user interaction |
| Запуск и конфигурация | Выполнено локально. `npm ci` в отдельной чистой копии, затем `npm start` и `npm run dev`. Vercel rewrite проверен для страниц и исключений ресурсов. [package.json](../package.json), [package-lock.json](../package-lock.json), [vercel.json](../vercel.json) |
| Git и вклад | Частично. Проверены история ветки и состояние файлов. Merge PR №2 подтверждён, история прежних этапов содержит требуемое число изменений. Равный вклад двух участников, распределение F1–F12 и согласование формата сдачи не подтверждены. [PR №2](https://github.com/Nuradill-P/CinemaHub/pull/2), [README.md](../README.md) |
| Публичная демонстрация | Частично. Публичный адрес отвечает HTTP 200, прямые URL отдают оболочку. Имена JS и CSS отличаются от локальной сборки. Для текущего редизайна используется локальная демонстрация. [Публичный CinemaHub](https://cinemahub-sigma.vercel.app/) |
| README и скриншоты | Выполнено для текущей реализации. Скриншоты локальные, материалы и библиотеки перечислены. Подтверждение вклада пары остаётся открытым |
| PDF 4–6 страниц и презентация 8–10 слайдов | Не подтверждены в рабочей копии. Это отдельные материалы сдачи |
| Устная защита | Ожидает проведения. План готов. Оригинал лектора отводит 7 минут на пару, практика — 10–15 минут |

При чистой установке npm сообщил о завершении поддержки ESLint 9 и предупреждении политики install scripts для esbuild. Установка и запуск успешны. В рабочей копии известные форматы ключей не обнаружены при выборочном сканировании исходников и конфигурации. Проверка истории на секреты не выполнялась. PNG-референс остаётся локальным непрослеживаемым файлом, пригодным для исключения из будущего набора публикации.

## План устной защиты на 12 минут

| Время | Демонстрация |
| --- | --- |
| 0–2 мин | Цель сайта, главная, темы и сетка. Открыть каталог, поиск на двух языках, жанр из «Ещё» и сортировку. Скопировать адрес и перезагрузить |
| 2–4 мин | Быстрый просмотр через клавиатуру, Escape, детали фильма, избранное и счётчик. Показать восстановление списка |
| 4–6 мин | Открыть `/profile` гостем, показать валидацию формы, создать учебную сессию, восстановить её и выйти |
| 6–8 мин | Открыть `main.jsx`, `App.jsx` и `ProtectedRoute.jsx`. Объяснить три контекста, `Outlet`, параметры URL и программную навигацию |
| 8–10 мин | Открыть `useFetch.js`, `MovieCatalog.jsx` и `Modal.jsx`. Объяснить cleanup, динамический заголовок, составные компоненты и разницу между `useMemo`, `useCallback` и `React.memo` |
| 10–12 мин | Запустить `npm test`, показать результат Lighthouse и ответить на вопросы. Для правки вживую можно изменить подпись существующего порядка сортировки, сохранив его значение в URL |

На семиминутном экзамене первые пять минут отвести демонстрации и краткому разбору состояния. Оставшиеся две минуты использовать для вопросов и правки, которую попросит преподаватель.

Предлагаемый общий коммит: `feat: complete CinemaHub practical requirements and visual redesign`.
