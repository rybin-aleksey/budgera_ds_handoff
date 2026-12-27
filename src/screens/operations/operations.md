# Разбор автоматически загруженных операций

[Прототип Figma](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/Budgera?node-id=178-332). Интерактивный сценарий с локальными данными. Начало в /operations/all. Выбор и поиск категории объединены в карточке. Групповой режим открывается кнопкой списка или отметкой строки. Восстановление после сбоя можно проверить на /operations/sync-error. Изменения действуют до перезагрузки страницы. На главной странице реестр формирует превью из тех же React-компонентов.

| Экран                         | Роут                                                   | Figma                                                                                      |
| ----------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| 1.01 Все операции             | [/operations/all](/operations/all)                     | [642:5997](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/Budgera?node-id=642-5997)   |
| 1.02 Не проверены             | [/operations/pending](/operations/pending)             | [642:6053](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/Budgera?node-id=642-6053)   |
| 1.03 Операция без категории   | [/operations/uncategorized](/operations/uncategorized) | [642:6109](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/Budgera?node-id=642-6109)   |
| 1.04 Выбор категории          | [/operations/categories](/operations/categories)       | [562:10294](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/Budgera?node-id=562-10294) |
| 1.06 Категория выбрана        | [/operations/categorized](/operations/categorized)     | [642:6744](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/Budgera?node-id=642-6744)   |
| 1.07 Детали операции          | [/operations/details](/operations/details)             | [642:6894](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/Budgera?node-id=642-6894)   |
| 1.08 Разделение суммы         | [/operations/split](/operations/split)                 | [642:6985](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/Budgera?node-id=642-6985)   |
| 1.09 Сумма распределена       | [/operations/allocated](/operations/allocated)         | [642:7101](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/Budgera?node-id=642-7101)   |
| 1.10 Выбраны 3 операции       | [/operations/selection](/operations/selection)         | [642:7217](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/Budgera?node-id=642-7217)   |
| 1.11 Категория для группы     | [/operations/bulk](/operations/bulk)                   | [642:7923](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/Budgera?node-id=642-7923)   |
| 1.12 Предпросмотр изменений   | [/operations/preview](/operations/preview)             | [642:8657](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/Budgera?node-id=642-8657)   |
| 1.13 Сбой загрузки счёта      | [/operations/sync-error](/operations/sync-error)       | [642:9405](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/Budgera?node-id=642-9405)   |
| 1.14 Нет операций по фильтрам | [/operations/empty](/operations/empty)                 | [642:9466](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/Budgera?node-id=642-9466)   |
| 1.15 Частичное сохранение     | [/operations/partial](/operations/partial)             | [642:9527](https://www.figma.com/design/S20A4Bpy7gJFKUGZa9gsjx/Budgera?node-id=642-9527)   |

Journal объединяет TransactionRow, DayHeader, ReviewFilterChips и Notice. Details использует OperationHeader, OperationSegmentedControl, CategoryTile, Chevron, MoreIcon и Button. Групповые окна используют DialogHeader. Графика из Figma находится в public/operations.

Журнал, поля карточки, распределение суммы и результаты группового изменения собраны локально. Значения в списке и открытой операции на экранах 1.03–1.04 отличаются в исходнике и сохранены без пересчёта. На узком экране карточка заменяет журнал. /demo открывает исходный пример базы. Для прямых ссылок при размещении статической сборки нужен возврат index.html для путей /operations/*.

