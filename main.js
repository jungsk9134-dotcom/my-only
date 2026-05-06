document.getElementById('generate-btn').addEventListener('click', () => {
  const container = document.getElementById('lotto-numbers');
  const numbers = generateLottoNumbers();
  
  // Clear container
  container.innerHTML = '';
  
  // Create and add balls with delay
  numbers.forEach((num, index) => {
    setTimeout(() => {
      const ball = document.createElement('div');
      ball.className = `ball animate ${getColorRange(num)}`;
      ball.textContent = num;
      container.appendChild(ball);
    }, index * 100);
  });
});

function generateLottoNumbers() {
  const numbers = [];
  while (numbers.length < 6) {
    const random = Math.floor(Math.random() * 45) + 1;
    if (!numbers.includes(random)) {
      numbers.push(random);
    }
  }
  return numbers.sort((a, b) => a - b);
}

function getColorRange(num) {
  if (num <= 10) return 'range-1';
  if (num <= 20) return 'range-2';
  if (num <= 30) return 'range-3';
  if (num <= 40) return 'range-4';
  return 'range-5';
}
