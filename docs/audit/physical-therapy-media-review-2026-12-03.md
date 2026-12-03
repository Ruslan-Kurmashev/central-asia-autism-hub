# Редакционная подготовка: физическая терапия

Дата подготовки: 3 декабря 2026. Статус: локальный проект редакции, не коммит и не публикация. Существующие publishedAt, updatedAt, versionNote, draft, translationKey, URL сохранены в кандидате. При утверждённой публикации обновить updatedAt и versionNote по правилам репозитория. Существующая публичная статья не затронута.

## Фотографии

Лицензия: https://www.pexels.com/license/ (страница проверена 3 декабря 2026). Стоковые иллюстрации, не реальные пациенты AutismHub, диагноз изображённых людей не утверждается. Окончательный визуальный осмотр и JPEG-проверка обязательны перед публикацией. Не требуется изменение самих фото, только штатное получение JPEG в размерах существующего downloader.

| Файл | ID | Автор | Источник | Место |
| --- | --- | --- | --- | --- |
| parent-physical-therapy-balance-board.jpg | 30483062 | Cansu Hangül | https://www.pexels.com/photo/physiotherapy-balance-training-session-30483062/ | Существующая обложка |
| parent-pt-stairs-7938058.jpg | 7938058 | Pavel Danilyuk | https://www.pexels.com/photo/father-help-walking-down-by-stairs-7938058/ | Раздел 2 |
| parent-pt-mobility-13731099.jpg | 13731099 | Q. Hưng Phạm | https://www.pexels.com/photo/laughing-boy-walking-with-walking-frame-13731099/ | Раздел 4 |
| parent-movement-balance-12689071.jpg | 12689071 | Vidal Balielo Jr. | https://www.pexels.com/photo/child-during-game-12689071/ | Раздел 5, повторное использование существующего файла из обзора движения |
| parent-pt-medical-check-18830315.jpg | 18830315 | Muziyan Du | https://www.pexels.com/photo/a-boy-at-the-doctor-18830315/ | Раздел 9 |

Три новых записи для scripts/sync-editorial-photos.mjs после успешной проверки JPEG:

```js
['parent-pt-stairs-7938058.jpg', '7938058'],
['parent-pt-mobility-13731099.jpg', '13731099'],
['parent-pt-medical-check-18830315.jpg', '18830315'],
```

Попытка HTTP GET точных JPEG-адресов из рабочего контейнера вернула сетевую ошибку для всех пяти, включая ранее использованные фото. Это не подтверждает HTTP 404 и не подтверждает доступность файлов. Страницы и описания проверены по доступным результатам Pexels. Изображения не проверены визуально в полном разрешении. Перед коммитом проверить бинарные файлы по точной схеме downloader или использовать штатную проверку в отдельной ветке. Обновить docs/editorial-image-sources.md.

## Видео

- HSE Ireland, Walking up and down steps and stairs: https://www.youtube.com/watch?v=UgnViAb6sDo
- HSE Ireland, Gross motor skills for toddlers: https://www.youtube.com/watch?v=0xbf4Yi8e5k

Оба опубликованы 16 мая 2026, серия Move and Grow детской физиотерапевтической службы HSE Mid West. Названия, канал и описания найдены. Это общие материалы развития движения, не протокол терапии аутизма. Полный просмотр и разрешение встраивания/фактическое воспроизведение не подтверждены. Использовать текущий click-to-load, не скачивать и не переиздавать видео. В тексте оставлены прямые ссылки и язык.

## Источники и пределы проверки

Сохранены восемь исходных источников. Исправлен журнал Rosales et al. (2025): Physical & Occupational Therapy in Pediatrics, DOI 10.1080/01942638.2025.2498357. Проверены доступные аннотации четырёх обзоров и страница ChoosePT, открыта страница WHO. Прямые страницы PubMed ограничены CAPTCHA, использованы индексированные аннотации и доступные издательские страницы. Документы Казахстана доступны в поисковых копиях официального ресурса Әділет, однако текущую редакцию и статус действия на основной странице подтвердить не удалось. Не добавлены утверждения о праве на услуги, финансировании или лицензировании. Сохранены прежние даты доступа там, где полная сверка не проведена. Независимая медицинская рецензия не проводилась, статусы evidence-register не повышены.

## Перед публикацией

Проверить правила и точную номенклатуру Казахстана, полный просмотр двух видео, доступность JPEG и визуальную пригодность. Сверить claims-register для изменённых keyPoints, обновить необходимые записи без присвоения verified. Внести изменения только в целевую статью, downloader, реестр фотографий и необходимый журнал редакционного аудита. Запустить обязательные npm run check:type-scale, npm run validate, браузерный QA 360/768/1440. После явного разрешения на публикацию проверить deploy и живую страницу. Не заменять текущую статью непроверенным кандидатом.

## Release update, 2026-12-03

Owner approved the revision. Three new Pexels source pages re-opened and creator/description confirmed. HSE Ireland video titles, publication date, and descriptions confirmed via indexed YouTube records for both IDs. Direct playback and actual embedding remain unverified. Current legal text on Adilet remained inaccessible, so the article no longer asserts a current nomenclature classification and explicitly directs readers to check the latest version. The original two legal reference links are retained with limitations. Added the directly relevant overview of systematic reviews from 12 October 2026 (PMID 42861593, DOI 10.1080/01942638.2026.2740564): abstract checked against PubMed and publisher. Evidence quality low to very low, no new efficacy promise. Source count now nine. A pending claim record documents the APTA source cross-check. Existing original publication date and route unchanged. No independent clinical review claimed. Build and browser checks must complete before publication is reported.
