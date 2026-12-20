// поиск изменения по номеру
// checkTasks() должна быть определена в скрипте, куда вставляется сниппет
var Change = new SCFile("cm3r", SCFILE_READONLY);
var sChange = Change.doSelect("number=\"C313997\"");
if (sChange == RC_SUCCESS) {
	checkTasks(Change);
}