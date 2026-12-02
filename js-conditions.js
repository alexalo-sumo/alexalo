'use strict';

// ===== Завдання 1. Парне чи непарне =====
/*
{
  const input = prompt('Завдання 1. Введіть ціле число:');
  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const n = Number(input);
    if (Number.isNaN(n) || !Number.isInteger(n)) {
      console.log('Потрібно ввести ціле число');
    } else if (n % 2 === 0) {
      console.log(`Число ${n} парне`);
    } else {
      console.log(`Число ${n} непарне`);
    }
  }
}
*/

// ===== Завдання 2. Знак числа =====
/*
{
  const input = prompt('Завдання 2. Введіть число:');
  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const n = Number(input);
    if (Number.isNaN(n)) {
      console.log('Потрібно ввести число');
    } else if (n > 0) {
      console.log(`Число ${n} додатне`);
    } else if (n < 0) {
      console.log(`Число ${n} від'ємне`);
    } else {
      console.log('Це нуль');
    }
  }
}
*/

// ===== Завдання 3. Більше з двох чисел =====
/*
{
  const input1 = prompt('Завдання 3. Введіть перше число:');
  const input2 = prompt('Завдання 3. Введіть друге число:');
  if (input1 === null || input2 === null) {
    console.log('Введення скасовано');
  } else if (input1.trim() === '' || input2.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const a = Number(input1);
    const b = Number(input2);
    if (Number.isNaN(a) || Number.isNaN(b)) {
      console.log('Обидва значення мають бути числами');
    } else if (a > b) {
      console.log(`Більше число: ${a}`);
    } else if (b > a) {
      console.log(`Більше число: ${b}`);
    } else {
      console.log('Числа рівні');
    }
  }
}
*/

// ===== Завдання 4. Рівень навчальних досягнень =====
/*
{
  const input = prompt('Завдання 4. Введіть оцінку (1–12):');
  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const grade = Number(input);
    if (Number.isNaN(grade) || !Number.isInteger(grade) || grade < 1 || grade > 12) {
      console.log('Оцінка має бути цілим числом від 1 до 12');
    } else if (grade <= 3) {
      console.log('Початковий рівень');
    } else if (grade <= 6) {
      console.log('Середній рівень');
    } else if (grade <= 9) {
      console.log('Достатній рівень');
    } else {
      console.log('Високий рівень');
    }
  }
}
*/

// ===== Завдання 5. Пора року =====
/*
{
  const input = prompt('Завдання 5. Введіть номер місяця (1–12):');
  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const month = Number(input);
    if (Number.isNaN(month) || !Number.isInteger(month) || month < 1 || month > 12) {
      console.log('Такого місяця немає');
    } else if (month === 12 || month === 1 || month === 2) {
      console.log('Зима');
    } else if (month >= 3 && month <= 5) {
      console.log('Весна');
    } else if (month >= 6 && month <= 8) {
      console.log('Літо');
    } else {
      console.log('Осінь');
    }
  }
}
*/

// ===== Завдання 6. Порада щодо одягу =====
/*
{
  const input = prompt('Завдання 6. Введіть температуру повітря (°C):');
  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const t = Number(input);
    if (Number.isNaN(t)) {
      console.log('Введіть коректну температуру');
    } else if (t < -10) {
      console.log('Дуже холодно, краще залишитися вдома');
    } else if (t <= 0) {
      console.log('Зимова куртка, шапка й рукавиці');
    } else if (t <= 10) {
      console.log('Демісезонна куртка');
    } else if (t <= 20) {
      console.log('Светр або вітровка');
    } else {
      console.log('Футболка');
    }
  }
}
*/

// ===== Завдання 7. Високосний рік =====
/*
{
  const input = prompt('Завдання 7. Введіть рік:');
  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const year = Number(input);
    if (Number.isNaN(year) || !Number.isInteger(year) || year <= 0) {
      console.log('Введіть коректний рік');
    } else {
      const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
      console.log(isLeap ? `${year} — високосний рік` : `${year} — звичайний рік`);
    }
  }
}
*/

// ===== Завдання 8. Квиток у кіно =====
/*
{
  const ageInput = prompt('Завдання 8. Введіть ваш вік:');
  if (ageInput === null) {
    console.log('Введення скасовано');
  } else if (ageInput.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const age = Number(ageInput);
    if (Number.isNaN(age) || age < 0) {
      console.log('Некоректний вік');
    } else {
      const isWeekend = confirm('Сьогодні вихідний день?');
      const isStudent = confirm('Ви студент?');
      const basePrice = isWeekend ? 200 : 150;
      let finalPrice = basePrice;

      if (age < 6) {
        finalPrice = 0;
      } else if ((age >= 6 && age <= 17) || age >= 60) {
        finalPrice = basePrice * 0.7;
      } else if (isStudent) {
        finalPrice = basePrice * 0.8;
      }

      console.log(`Ціна квитка: ${finalPrice} грн`);
    }
  }
}
*/

// ===== Завдання 9. Вхід до системи =====
/*
{
  const VALID_LOGIN = 'student';
  const VALID_PASS = 'js2026';

  const loginInput = prompt('Завдання 9. Введіть логін:');
  if (loginInput === null) {
    console.log('Вхід скасовано');
  } else if (loginInput.trim() === '') {
    console.log('Логін не може бути порожнім');
  } else if (loginInput.trim().toLowerCase() !== VALID_LOGIN) {
    console.log('Користувача не знайдено');
  } else {
    const passInput = prompt('Введіть пароль:');
    if (passInput === null) {
      console.log('Вхід скасовано');
    } else if (passInput === VALID_PASS) {
      console.log(`Вітаємо, ${VALID_LOGIN}!`);
    } else {
      console.log('Неправильний пароль');
    }
  }
}
*/

// ===== Завдання 10. Трикутник =====
/*
{
  const aIn = prompt('Завдання 10. Сторона a:');
  const bIn = prompt('Завдання 10. Сторона b:');
  const cIn = prompt('Завдання 10. Сторона c:');

  if (aIn === null || bIn === null || cIn === null) {
    console.log('Введення скасовано');
  } else if (aIn.trim() === '' || bIn.trim() === '' || cIn.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const a = Number(aIn);
    const b = Number(bIn);
    const c = Number(cIn);

    if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
      console.log('Сторони мають бути додатними числами');
    } else if (a + b <= c || a + c <= b || b + c <= a) {
      console.log('Трикутник з такими сторонами не існує');
    } else {
      let type = '';
      if (a === b && b === c) {
        type = 'Рівносторонній трикутник';
      } else if (a === b || b === c || a === c) {
        type = 'Рівнобедрений трикутник';
      } else {
        type = 'Різносторонній трикутник';
      }

      const isRight =
        Math.abs(a * a + b * b - c * c) < 1e-9 ||
        Math.abs(a * a + c * c - b * b) < 1e-9 ||
        Math.abs(b * b + c * c - a * a) < 1e-9;

      console.log(isRight ? `${type}, прямокутний` : type);
    }
  }
}
*/

// ===== Завдання 11. Кошик і тернарний оператор =====
/*
{
  const countIn = prompt('Завдання 11. Введіть кількість товарів:');
  const sumIn = prompt('Завдання 11. Введіть суму замовлення, грн:');

  if (countIn === null || sumIn === null) {
    console.log('Введення скасовано');
  } else if (countIn.trim() === '' || sumIn.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const n = Number(countIn);
    const sum = Number(sumIn);

    if (!Number.isInteger(n) || n < 0 || Number.isNaN(sum) || sum < 0) {
      console.log('Введіть коректні значення');
    } else {
      const lastDigit = n % 10;
      const lastTwo = n % 100;
      let word = 'товарів';

      if (lastDigit === 1 && lastTwo !== 11) {
        word = 'товар';
      } else if (lastDigit >= 2 && lastDigit <= 4 && (lastTwo < 12 || lastTwo > 14)) {
        word = 'товари';
      }

      console.log(`У кошику ${n} ${word}. Доставка: ${sum >= 1000 ? 'безкоштовна' : '80 грн'}`);
    }
  }
}
*/

// ===== Завдання 12. Знайдіть і виправте помилки =====
{
  console.log('--- Завдання 12 ---');
  const age = 75;
  if (age >= 18 && age <= 60) {
    console.log('Робочий вік');
  } else {
    console.log('Не робочий вік');
  }

  let role = 'user';
  if (role === 'admin') {
    console.log('Панель адміністратора');
  }

  const count = 0;
  if (count >= 0) {
    console.log(`На складі: ${count}`);
  } else {
    console.log('Кількість не вказано');
  }

  const isAdmin = false;
  if (isAdmin) {
    console.log('Доступ дозволено');
    console.log('Усі записи видалено');
  }

  const score = 95;
  if (score >= 90) {
    console.log('Відмінно');
  } else if (score >= 75) {
    console.log('Добре');
  } else if (score >= 60) {
    console.log('Задовільно');
  }

  const answer = 5;
  if (answer === 5) {
    console.log('Правильно!');
  }
}

// ===== Завдання 13. Закони де Моргана та іменовані умови =====
{
  console.log('--- Завдання 13 ---');
  const age = 16;
  const hasTicket = true;
  console.log('а)', !(age >= 18 && hasTicket) === (age < 18 || !hasTicket));

  const isWeekend = false;
  const isHoliday = true;
  console.log('б)', !(isWeekend || isHoliday) === (!isWeekend && !isHoliday));

  const x = 12;
  console.log('в)', !(x > 0 && x < 10) === (x <= 0 || x >= 10));

  const user = { age: 21, balance: 500, isBlocked: false };
  const price = 300;

  const isAdult = user.age >= 18;
  const canAfford = user.balance >= price;
  const isActive = !user.isBlocked;

  if (isAdult && canAfford && isActive) {
    console.log('Можна купити');
  }
}

// ===== Завдання 14. Індекс маси тіла =====
/*
{
  const weightIn = prompt('Завдання 14. Введіть вагу (кг):');
  const heightIn = prompt('Завдання 14. Введіть зріст (см):');

  if (weightIn === null || heightIn === null) {
    console.log('Введення скасовано');
  } else if (weightIn.trim() === '' || heightIn.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const weight = Number(weightIn);
    const heightCm = Number(heightIn);

    if (Number.isNaN(weight) || weight < 20 || weight > 300) {
      console.log('Вага має бути від 20 до 300 кг');
    } else if (Number.isNaN(heightCm) || heightCm < 50 || heightCm > 250) {
      console.log('Зріст має бути від 50 до 250 см');
    } else {
      const heightM = heightCm / 100;
      const bmi = weight / (heightM * heightM);
      const bmiRounded = bmi.toFixed(1);
      let category = '';

      if (bmi < 18.5) {
        category = 'недостатня вага';
      } else if (bmi < 25) {
        category = 'норма';
      } else if (bmi < 30) {
        category = 'надлишкова вага';
      } else {
        category = 'ожиріння';
      }

      console.log(`ІМТ ${bmiRounded} — ${category}`);
    }
  }
}
*/

// ===== Завдання 15. Координатна площина =====
/*
{
  const xIn = prompt('Завдання 15. Введіть координату x:');
  const yIn = prompt('Завдання 15. Введіть координату y:');

  if (xIn === null || yIn === null) {
    console.log('Введення скасовано');
  } else if (xIn.trim() === '' || yIn.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const x = Number(xIn);
    const y = Number(yIn);

    if (Number.isNaN(x) || Number.isNaN(y)) {
      console.log('Координати мають бути числами');
    } else if (x === 0 && y === 0) {
      console.log('Початок координат');
    } else if (x === 0) {
      console.log('Точка лежить на осі Y');
    } else if (y === 0) {
      console.log('Точка лежить на осі X');
    } else if (x > 0 && y > 0) {
      console.log('I чверть');
    } else if (x < 0 && y > 0) {
      console.log('II чверть');
    } else if (x < 0 && y < 0) {
      console.log('III чверть');
    } else {
      console.log('IV чверть');
    }
  }
}
*/

// ===== Завдання 16. Вартість доставки =====
/*
{
  const weightIn = prompt('Завдання 16. Введіть вагу посилки (0–30 кг):');
  const zoneIn = prompt('Завдання 16. Зона доставки (1 — місто, 2 — область, 3 — Україна):');
  const orderSumIn = prompt('Завдання 16. Сума замовлення, грн:');

  if (weightIn === null || zoneIn === null || orderSumIn === null) {
    console.log('Введення скасовано');
  } else if (weightIn.trim() === '' || zoneIn.trim() === '' || orderSumIn.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const weight = Number(weightIn);
    const zone = Number(zoneIn);
    const orderSum = Number(orderSumIn);

    if (Number.isNaN(weight) || weight <= 0 || weight > 30) {
      console.log('Вага має бути від 0 до 30 кг');
    } else if (zone !== 1 && zone !== 2 && zone !== 3) {
      console.log('Зона має бути 1, 2 або 3');
    } else if (Number.isNaN(orderSum) || orderSum < 0) {
      console.log('Некоректна сума замовлення');
    } else {
      const isUrgent = confirm('Потрібна термінова доставка?');
      let cost = zone === 1 ? 60 : zone === 2 ? 90 : 120;

      if (weight > 2) {
        cost += Math.ceil(weight - 2) * 10;
      }

      if (isUrgent) {
        cost *= 1.5;
      } else if (orderSum >= 2000) {
        cost = 0;
      }

      console.log(`Вартість доставки: ${cost} грн`);
    }
  }
}
*/

// ===== Завдання 17. Камінь, ножиці, папір =====
/*
{
  const userRaw = prompt('Завдання 17. Оберіть: камінь, ножиці або папір:');
  if (userRaw === null) {
    console.log('Введення скасовано');
  } else {
    const user = userRaw.trim().toLowerCase();
    if (user !== 'камінь' && user !== 'ножиці' && user !== 'папір') {
      console.log('Некоректний вибір. Введіть: камінь, ножиці або папір');
    } else {
      const random = Math.floor(Math.random() * 3);
      const computer = random === 0 ? 'камінь' : random === 1 ? 'ножиці' : 'папір';

      console.log(`Ваш вибір: ${user} | Комп'ютер: ${computer}`);

      const userWins =
        (user === 'камінь' && computer === 'ножиці') ||
        (user === 'ножиці' && computer === 'папір') ||
        (user === 'папір' && computer === 'камінь');

      if (user === computer) {
        console.log('Нічия');
      } else if (userWins) {
        console.log('Ви перемогли');
      } else {
        console.log("Переміг комп'ютер");
      }
    }
  }
}
*/
