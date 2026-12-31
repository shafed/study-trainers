/* Shared trainer infrastructure. Keep subject-specific semantics in adapters. */
(function(root,factory){
  const api=factory(root);
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.TrainerLabels=api;
})(typeof window==='object'?window:null,function(root){
  'use strict';
  const folds=Object.freeze({answer:'Ответ',solution:'Разбор',hint:'Подсказка',statement:'Формулировка',proof:'Доказательство',idea:'Идея доказательства'});
  const grades=Object.freeze(['Повторить','С подсказкой','Самостоятельно']);
  const undoGrade='Отменить оценку',assessment='Самооценка',journal='Журнал ошибок';
  const tabs=Object.freeze({
    theory:'Теория',practice:'Задачи',variants:'Варианты',progress:'Прогресс',
    reference:'Шпаргалка',sources:'Источники',examples:'Разбор задач'
  });
  const copy=Object.freeze({condition:'Условие',answer:folds.answer,solution:folds.solution,statement:folds.statement,proof:folds.proof,scheme:'Схема'});
  const storage=Object.freeze({
    failed:'Не удалось сохранить в браузере.',
    lost:'Прежнюю запись вернуть в браузер не удалось, она осталась только на этой странице. Не закрывайте её.',
    cloud:'При включённой синхронизации прогресс сбросится и в облаке.',
    damaged:'Сохранённый прогресс повреждён: новые записи не сохраняются, старая запись не изменена.'
  });
  const variant=Object.freeze({
    random:'Новый вариант',code:'Открыть по коду',openCode:'Открыть вариант',history:'История вариантов',codeDisclosure:'Код варианта',
    open:'Открыть',resume:'Продолжить',delete:'Удалить',close:'Закрыть вариант',
    complete:'Завершить вариант',repeat:'Повторить',repeatVariant:'Повторить вариант',unfinished:'Незавершённые',finished:'Завершённые',
    empty:'Пока нет вариантов.',noCurrent:'Нет открытого варианта.',emptyCurrent:'Нет открытого варианта. Создай новый или продолжи сохранённый.',
    confirmDelete:'Удалить вариант из истории? Оценки карточек и журнал ошибок сохранятся.',
    grades
  });
  return Object.freeze({folds,grades,undoGrade,assessment,journal,tabs,copy,storage,variant});
});
