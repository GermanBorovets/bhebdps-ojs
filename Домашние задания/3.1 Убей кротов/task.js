(() => {
  const hitCounter = document.getElementById('dead');
  const missCounter = document.getElementById('lost');

  function getHole(index) {
    return document.getElementById('hole' + index);
  }

  function countClick(event) {
    const hole = event.currentTarget;
    const counter = hole.classList.contains('hole_has-mole') ? hitCounter : missCounter;
    counter.textContent = Number(counter.textContent) + 1;

    const won = Number(hitCounter.textContent) === 10;
    const lost = Number(missCounter.textContent) === 5;

    if (won || lost) {
      alert(won ? 'Победа!' : 'Вы проиграли!');
      hitCounter.textContent = '0';
      missCounter.textContent = '0';
    }
  }

  for (let i = 1; i <= 9; i += 1) {
    getHole(i).addEventListener('click', countClick);
  }
})();
