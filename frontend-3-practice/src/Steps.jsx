export default function Steps() {
  return (
    <ol className="steps" aria-label="Этапы записи">
    <li className="step"><span className="number">1</span>Мастер</li>
    <li className="step"><span className="number">2</span>Услуги</li>
    <li className="step" aria-current="step"><span className="number">3</span>Дата и время</li>
    <li className="step"><span className="number">4</span>Контакты</li>
    <li className="step"><span className="number">5</span>Проверка</li>
  </ol>
  );
}
