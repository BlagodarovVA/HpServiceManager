# HpServiceManager

Сборник готовых фрагментов кода для **HP Service Manager (HPSM / OpenText Service Manager)**.
Код написан на диалекте JavaScript, встроенном в SM (RAD JavaScript: `SCFile`, `SCDatum`,
`vars`, `record`, `system.functions`, `lib.*`, `funcs`, `RC_SUCCESS`), и вставляется
в правила (Ruleset), форматконтроли, триггеры и скрипты (Script Library / SE).

## Состав

| Файл | Назначение |
|------|------------|
| `authorizeCI.js` | Авторизация КЕ (`deviceanalyze`): перевод инцидентов `probsummary` в работу и в «Решено», затем `AuthorizationStatus 3 → 2`, `Diff = ["Авторизовано"]`, вызов `lib.BvCiAnalyzeService.AutorizeNode()` для `device` в транзакции. |
| `delScheduler.js` | Триггер: удаляет запись планировщика, если `record.name` совпадает с `/Update C...... Affected Services/`. |
| `logToFileTxt.js` | Функция `log(txt)`: пишет в журнал SM (`rtecall("log")`) или в файл `C:\logs\FILENAME.log` в зависимости от настройки `RequestEnv/logroutedestination`. |
| `msgWithBtnOnDisp.js` | Вывод сообщения с кнопкой OK на экран пользователя через `callrad("mb.ok")`. |
| `searchCm3rOnNumber.js` | Поиск изменения в `cm3r` по номеру и вызов `checkTasks()` (функция должна быть определена в скрипте-приёмнике). |
| `sendHTMLFromJS.js` | Сбор координаторов запроса (`coordinator.request`, `coordinator2.request`) из записи `assignment` по `record['assigned.group']` в массив `users`. |
| `sendNotifForUser.js` | Если на записи выставлен `cust.visible` и заполнены `$cm.activity`/`$cm.update`, добавляет операцию в `activitycm3r` для связанных через `screlation` изменений категории «Предложение». |
| `uniqueArr.js` | `unique(array)` — удаление дубликатов из массива `SCDatum` (строковое сравнение после `sort()`). |
| `unlockResource.js` | `unlock(resource)` — снятие блокировки записи (`$L.file`) через `callrad("unlock")`; соответствует правилу `se.unlock.object` из `utility.txt`. |
| `utility.txt` | Шпаргалка: команды SM (`sl`, `sm`), лицензии, quiesce, `counters`, `file.load`, настройки поиска, перепланировка действий, пути веб-клиента и т.п. |

## Правила использования

- Файлы — **сниппеты**, а не самостоятельный проект: `package.json`, сборки и тестов нет.
  Нужный фрагмент копируется в соответствующий скрипт/правило SM.
- Перед использованием результата `doSelect`/`doAction` проверяйте `RC_SUCCESS`; для чтения
  записей используется `new SCFile(..., SCFILE_READONLY)`.
- Часть сниппетов опирается на внешний код стенда: `lib.BvCiAnalyzeService.AutorizeNode`,
  `lib.settings.getSettingValue`, `lib.interoperabilityHelpers.rescheduleAction`,
  `lib.ChangeBev.removeOpFromAppDef`, `checkTasks(...)`, `funcs.transaction_start/end`,
  `makeDir`, `writeFile` — они доступны только в контексте конкретного рулсета/окружения SM.
- `unique()` сортирует значения как строки (`Array.sort()` без компаратора) — для числовых
  массивов порядок будет лексикографическим.
