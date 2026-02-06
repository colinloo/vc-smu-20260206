class TotoGenerator extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });

    const wrapper = document.createElement('div');
    wrapper.setAttribute('class', 'toto-generator');

    const title = document.createElement('h1');
    title.textContent = 'Toto Number Generator';

    const numbersContainer = document.createElement('div');
    numbersContainer.setAttribute('class', 'numbers');

    const button = document.createElement('button');
    button.textContent = 'Generate Numbers';

    const style = document.createElement('style');
    style.textContent = `
      .toto-generator {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 2rem;
        background-color: #f0f0f0;
        border-radius: 1rem;
        box-shadow: 0 10px 20px rgba(0,0,0,0.19), 0 6px 6px rgba(0,0,0,0.23);
      }
      h1 {
        margin-bottom: 2rem;
        font-size: 2.5rem;
        color: #333;
        text-align: center;
      }
      .numbers {
        display: flex;
        justify-content: center;
        margin-bottom: 2rem;
      }
      .number {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 4rem;
        height: 4rem;
        margin: 0 0.5rem;
        border-radius: 50%;
        background-color: #fff;
        font-size: 1.5rem;
        font-weight: bold;
        color: #333;
        box-shadow: 0 5px 10px rgba(0,0,0,0.1);
      }
      button {
        padding: 1rem 2rem;
        border: none;
        border-radius: 0.5rem;
        background-color: #4CAF50;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 5px 10px rgba(0,0,0,0.1);
      }
      button:hover {
        background-color: #45a049;
        transform: translateY(-2px);
        box-shadow: 0 8px 15px rgba(0,0,0,0.2);
      }
    `;

    shadow.appendChild(style);
    shadow.appendChild(wrapper);
    wrapper.appendChild(title);
    wrapper.appendChild(numbersContainer);
    wrapper.appendChild(button);

    button.addEventListener('click', () => {
      this.generateNumbers(numbersContainer);
    });
  }

  generateNumbers(container) {
    container.innerHTML = '';
    const numbers = new Set();
    while (numbers.size < 6) {
      numbers.add(Math.floor(Math.random() * 49) + 1);
    }
    for (const number of numbers) {
      const numberElement = document.createElement('div');
      numberElement.setAttribute('class', 'number');
      numberElement.textContent = number;
      container.appendChild(numberElement);
    }
  }
}

customElements.define('toto-generator', TotoGenerator);