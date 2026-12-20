//--------------------------------------АВТОРИЗАЦИЯ КЕ------------------------------------------
// переводим инциденты в работу 
var IM = new SCFile("probsummary");
var rc_IM = IM.doSelect("current.phase=\"Категоризация\" and contact.service=\"integrator_cm\" and affected.item=\"Сервис Деск (HPSM)\"");
while (rc_IM == RC_SUCCESS)
{
	print(IM.number);
	IM["assignee.name"] = 'falcon';
	IM["problem.status"] = 'Обрабатывается';
	IM.doAction("save");
	rc_IM = IM.getNext();
}


// переводим инциденты в Решено 
var IMRes = new SCFile("probsummary");
var rc_IM = IMRes.doSelect("current.phase=\"Исследование и восстановление\" and contact.service=\"integrator_cm\" and affected.item=\"Сервис Деск (HPSM)\"");
//var rc_IM = IMRes.doSelect("number=\"IM217205\"");
while (rc_IM == RC_SUCCESS)
{
	IMRes.assignment = 'Тестовая группа';
	IMRes.assignee_name = 'falcon';
	IMRes.bapb_cause = 'Сб3';
	IMRes.bapb_cause_type = 'Сб213';
	IMRes.resolution_code = 'Решено';
	IMRes.resolution[0]="Закрыто после авторизации КЕ";
	IMRes.problem_status = 'Ожидает проверки решения';
	IMRes.doAction("save");
	print(IMRes.number);
	rc_IM = IMRes.getNext();
}


//авторизация КЕ, по которым создан инцидент
funcs.transaction_start();
var deviceanalyze = new SCFile("deviceanalyze");
var findKE = deviceanalyze.doSelect('AuthorizationStatus="3"');
if (findKE == RC_SUCCESS) {
	do {
		deviceanalyze.AuthorizationStatus = 2;
		deviceanalyze.Diff = ["Авторизовано"];
		deviceanalyze.AnalyzeDate = system.functions.tod();
		rc = deviceanalyze.doAction("save");

		var device = new SCFile("device", SCFILE_READONLY);
		var findDevice = device.doSelect('logical.name="'+deviceanalyze.logical_name+'"');
		if (findDevice == RC_SUCCESS) {
			do {
				try {
					lib.BvCiAnalyzeService.AutorizeNode(device.logical_name);
				} catch(e) {
					print(e);
				}
			} while (device.getNext() == RC_SUCCESS);
		}
	} while (deviceanalyze.getNext() == RC_SUCCESS);
}
print("Перенос в baseline завершён.");
funcs.transaction_end();

//--------------------------------------АВТОРИЗАЦИЯ КЕ------------------------------------------
