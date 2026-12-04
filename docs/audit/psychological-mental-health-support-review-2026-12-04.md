# Психологическая помощь и психическое здоровье при аутизме: редакционный отчёт

Дата подготовки: 4 декабря 2026 года. Статус: локальный черновик для согласования, не внесён в GitHub.

## Исходник и границы работы

- Репозиторий: https://github.com/Ruslan-Kurmashev/central-asia-autism-hub
- Коммит оригинала: `f618440bbd3fa55f399c94e3b289b49df58b403c`.
- Blob оригинала: `c8915cbeb282db8874e9d4951e31e1b86072ebeb`.
- Целевой файл: `src/content/pages/kz/ru/psychological-mental-health-support.md`.
- Первая публикация: 2026-10-05. Сохранены URL, translationKey, аудитория, riskLevel, disclaimerType, автор и редактор. `draft: true` только для файла на согласование. После утверждения требуется восстановить `draft: false` перед публикацией. Не менять исходную дату. Примечание к версии убрано из черновика по согласованному формату, его исторический текст необходимо сохранить в редакционном аудите.
- Старое примечание: «5 октября 2026: добавлен раздел PSY-008 по аутичной идентичности и самоадвокации, observational identity evidence отделён от intervention efficacy, добавлены ATAG, self-determination RCT и Казахстанский rights framework».
- 2 ссылки на неопубликованную отдельную статью adapted-cbt-autistic-people заменены переходом к опубликованной статье о КПТ. Черновик адаптированной КПТ не публикуется. Сохранены все шесть HTML-якорей старой статьи. Маршруты общей карты помощи, КПТ, AAC и поддержки родителей проверены по опубликованным метаданным репозитория.

## Структурный контроль

| Параметр | До | После |
| --- | ---: | ---: |
| Слова основного текста (разбиение по пробелам, включая разметку) | 3806 | 2427 |
| H2 | 13 | 10 |
| H3 | 39 | 3 |
| Таблицы | 0 | 5 |
| Фотографии | 1 | 5 |
| Видео | 0 | 2 |
| Ссылки в YAML sources | 35 | 36 |

YAML разобран PyYAML. Запрещённые знаки пунктуации U+2013, U+2014 и точка с запятой не обнаружены. Идентификаторы видео и пути фотографий уникальны в пределах новой статьи. Код и оформление сайта не менялись. Полная сборка Astro и браузерные тесты пока не выполнялись.

## Фотографии

Кандидаты из Pexels. Лицензия: https://www.pexels.com/license/ и https://www.pexels.com/terms-of-service/ (проверены 2026-12-04). Источник и автор каждого снимка сверены на странице фотостока. Снимки используются только как нейтральные иллюстрации общения и поддержки, без утверждения о диагнозе, клиническом состоянии, участии в исследованиях или одобрении проекта людьми на фото. Идентификаторы всех пяти отсутствовали в `docs/editorial-image-sources.md`, `scripts/sync-editorial-photos.mjs` и путях файлов дерева проверенного коммита. Это проверка по реестру и именам, не попиксельный аудит всей библиотеки. Прямая загрузка JPEG и визуальная проверка оригинальных файлов не подтверждены.

| Новый локальный файл в `public/images/editorial/photos/` | ID | Автор | Источник | Место |
| --- | --- | --- | --- | --- |
| parent-psychological-consultation-4100661.jpg | 4100661 | cottonbro studio | https://www.pexels.com/photo/man-in-black-suit-jacket-sitting-on-brown-wooden-armchair-4100661/ | Обложка: беседа подростка и взрослого специалиста |
| parent-psychological-family-talk-7055095.jpg | 7055095 | Pavel Danilyuk | https://www.pexels.com/photo/a-daughter-and-her-mother-talking-7055095/ | Раздел 2: разговор в семье |
| parent-psychological-assessment-8654102.jpg | 8654102 | Mikhail Nilov | https://www.pexels.com/photo/a-child-receiving-a-counseling-8654102/ | Раздел 3: консультация |
| parent-psychological-emotion-cards-7447266.jpg | 7447266 | Gustavo Fring | https://www.pexels.com/photo/photograph-of-a-therapist-showing-emotions-to-a-child-7447266/ | Раздел 5: карточки эмоций |
| parent-psychological-reading-earphones-12886809.jpg | 12886809 | Mizuno K | https://www.pexels.com/photo/boy-in-shirt-with-earphones-12886809/ | Раздел 8: выбор способа получения информации |

После утверждения добавить пять ID в существующий загрузчик фотографий и реестр происхождения. Старую обложку не удалять из проекта, она используется и в других материалах. Не отключать проверку загрузки. Если фотография недоступна, не подменять её непроверенным или уже использованным изображением.

## Видео

- Anxiety in autism explained, Autistica, 29 марта 2021: https://www.youtube.com/watch?v=7q3qTXUa9Pw. Раздел 2. Образовательный ролик, английский язык. В источнике указан спонсор Fujitsu. Не клинический протокол.
- My autism story: Mental Health, Autistica: https://www.youtube.com/watch?v=21iUSl4LeB4. Раздел 7. Личный рассказ о самопонимании и психическом здоровье, английский язык. Не доказательство эффективности и не обобщение опыта всех аутичных людей.

Проверены название, идентификатор, издатель и доступное описание через поисковые результаты. Полное воспроизведение и разрешение встраивания не проверены. Использован действующий шаблон загрузки YouTube только по нажатию с резервной ссылкой. Перед публикацией или в ходе QA проверить доступность и содержание видео.

## Доказательства и медицинская безопасность

Удалены четыре источника, использовавшиеся только для подтверждения присутствия ACT или mindfulness на рынке Казахстана (KAFU, частный специалист, ЕНУ, TALK2ME). Сохранены остальные 31 позиция из исходника, уточнены заметки. Добавлены пять позиций: метаанализ КПТ 2021, обзор обзоров 2026, обзор адаптаций взрослым 2024, NICE NG225 и официальный портал Казахстана с номерами экстренной помощи. Наличие ссылки в списке не означает полную повторную проверку исследования.

Повторно сверены по доступным рекомендациям или поисковым фрагментам: NICE CG170 и CG142, NICE NG225, PMID 34598734, 42220637, 39087319, 38709359, 42224908, 38659367, 40657585, 40598750, 22964266, 36510817, 42153912, 25132516, 39608000, 38334318, 42005921, 39954217, 37741059. Часть страниц PubMed при открытии возвращала CAPTCHA. Подробные сведения исходника в таких случаях не следует считать заново проверенными по полному тексту. В списке сохранены исходные даты обращения там, где повторного поиска не проводилось. Новые даты обращения обозначают просмотр доступной информации, а не полный текст. Полная проверка числовых данных, всех библиографических метаданных, исправлений и ретракций 36 источников не завершена. Независимая медицинская рецензия не проводилась.

Реквизиты закона Казахстана № 332-VIII подтверждены поисковым индексом официального портала «Әділет»: https://adilet.zan.kz/rus/docs/Z2600000332. Открытие полного текста не удалось. Не утверждаются конкретные юридические полномочия, обязательные сроки регистрации или актуальные условия сертификации. Прочие правовые ссылки оставлены как справочные. Экстренные номера подтверждены официальным источником: https://www.gov.kz/situations/55/199?lang=ru. Клиническая основа помощи после самоповреждения: https://www.nice.org.uk/guidance/ng225/chapter/recommendations. В кризисном разделе разделены срочная медицинская оценка и экстренная помощь при непосредственной угрозе. Не даются индивидуальные назначения, диагностика, инструкции по психотерапевтическим процедурам или обещания излечения.

## Интеграция после согласования

Проверить неизменность исходного blob, перенести одобренный Markdown с сохранением `publishedAt`, восстановить `draft: false`, актуализировать дату обновления по фактической дате работы. Добавить проверенные записи о фото, существенных медицинских утверждениях и источниках в реестр доказательств со статусом pending, сохранить этот отчёт и предыдущую историю. Для новых строк реестра проверить фактическую дату источника, формат ASD-XXXX, обязательные поля и точное совпадение с frontmatter. Не отмечать независимую проверку или статус verified без основания. Затем использовать штатный CI и Chromium QA. Публикация подтверждается только после успешного Pages deploy и проверки публичной страницы.

## Release record, 2026-12-04

Owner explicitly approved the supplied revision for publication. The approved text is transferred unchanged except for `draft: false`. Original publication date and route retained. Five licensed photo references registered in the existing downloader. Two pending evidence records added for NICE CG170 and NG225, with actual guideline publication dates and exact frontmatter source notes. Full source-level retraction audit, current Kazakhstan legal text, original JPEG visual inspection and video playback remain unconfirmed. Standard build and browser QA are not bypassed. The CBT article is unchanged in this commit.

## Owner-requested image replacements, 2026-12-04

Replaced the two body photos in sections 3 and 8 with the agreed consultation and reading-with-headphones photographs. Source pages: https://www.pexels.com/photo/young-lady-sitting-on-chair-and-speaking-with-crop-anonymous-female-psychologist-in-clinic-7176316/ and https://www.pexels.com/photo/a-boy-reading-a-book-while-listening-to-music-5306428/. Updated alt text, inline attribution, downloader and provenance ledger. The first publication date, metadata, clinical text, references, remaining photos, and videos are unchanged. The older asset records are retained for attribution history. Direct JPEG acquisition and live rendering still require the normal deployment checks.
