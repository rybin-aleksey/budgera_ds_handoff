# Создание и контроль планов

Интерактивный прототип. Каталог /plans. Использованы Sidebar, PeriodPicker, PlanTableHeader, PlanGroupHeader, Switcher, ChartCard, Notice, Dialog, DialogHeader, Button. Локально собраны сводка, графики из SVG Figma, настройки и варианты диалогов.

| Экран                               | Путь                         | Figma                                                                               |
| ----------------------------------- | ---------------------------- | ----------------------------------------------------------------------------------- |
| Расходы без плана                   | /plans/no-plan               | [645:9360](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-9360)   |
| Все категории                       | /plans/all                   | [645:9467](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-9467)   |
| Требуют внимания                    | /plans/attention             | [645:9624](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-9624)   |
| Постановка плана                    | /plans/setup                 | [645:9749](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-9749)   |
| Продукты · настройка                | /plans/groceries             | [645:9856](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-9856)   |
| Продукты · перерасход               | /plans/groceries-over        | [645:9938](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-9938)   |
| Продукты · график                   | /plans/groceries-chart       | [645:10025](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-10025) |
| План установлен                     | /plans/saved                 | [645:10123](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-10123) |
| Перенос средств                     | /plans/transfer              | [645:10239](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-10239) |
| Изменение лимита                    | /plans/change                | [645:10361](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-10361) |
| Период на графике                   | /plans/period                | [645:10475](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-10475) |
| Ошибка суммы                        | /plans/invalid               | [645:10571](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-10571) |
| Два плана на октябрь                | /plans/conflict              | [645:10653](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-10653) |
| Сбой сохранения                     | /plans/error                 | [645:10745](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-10745) |
| Кафе и рестораны · перерасход       | /plans/cafe-over             | [645:10835](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-10835) |
| Нет операций за выбранные даты      | /plans/empty                 | [645:10922](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-10922) |
| Кафе и рестораны · настройка        | /plans/cafe                  | [645:13204](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-13204) |
| Кафе и рестораны · перенос          | /plans/cafe-transfer         | [645:13349](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-13349) |
| Кафе и рестораны · изменение        | /plans/cafe-change           | [645:13471](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-13471) |
| Кафе и рестораны · перенесено 500 ₽ | /plans/cafe-transferred      | [645:13585](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-13585) |
| Кафе и рестораны · лимит 9 000 ₽    | /plans/cafe-updated          | [645:13730](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-13730) |
| Продукты · перенесено 500 ₽         | /plans/groceries-transferred | [645:13875](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-13875) |
| Продукты · лимит 9 000 ₽            | /plans/groceries-updated     | [645:13957](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/?node-id=645-13957) |

## Поведение

Начните с /plans/all. План и факт вводятся в целых рублях. Остаток рассчитывается автоматически. Нажмите название категории, чтобы открыть настройки. При перерасходе доступен перенос из развлечений или изменение лимита. Сохранение обновляет таблицу в памяти текущей сессии. Открытие экрана из каталога запускает независимый пример. Графики используют статичные SVG. Ошибка сохранения доступна через /plans/cafe?error=1. Проверки выполняются командой node plans.test.mjs.
