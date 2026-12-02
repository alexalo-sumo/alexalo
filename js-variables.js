'use strict';

// ===== Завдання 1. Підключення JavaScript =====
console.log('JavaScript успішно підключено!');

// ===== Завдання 2. Створення змінних різних типів =====
const userName = 'Олександр';
let userAge = 19;
let averageGrade = 10.8;
let isStudent = true;
let notAssigned;
let emptyValue = null;
const bigNumber = 900719925474099199n;
const uniqueId = Symbol('id');

console.log('userName:', userName, '| typeof:', typeof userName);
console.log('userAge:', userAge, '| typeof:', typeof userAge);
console.log('averageGrade:', averageGrade, '| typeof:', typeof averageGrade);
console.log('isStudent:', isStudent, '| typeof:', typeof isStudent);
console.log('notAssigned:', notAssigned, '| typeof:', typeof notAssigned);
console.log('emptyValue:', emptyValue, '| typeof:', typeof emptyValue);
console.log('bigNumber:', bigNumber, '| typeof:', typeof bigNumber);
console.log('uniqueId:', uniqueId, '| typeof:', typeof uniqueId);

// ===== Завдання 3. Перетворення типів даних =====
const conversions = [
  { initial: '125', converted: Number('125') },
  { initial: '15.75', converted: Number('15.75') },
  { initial: 250, converted: String(250) },
  { initial: true, converted: String(true) },
  { initial: 'false', converted: Boolean('false') },
  { initial: 0, converted: Boolean(0) },
  { initial: 1, converted: Boolean(1) },
  { initial: null, converted: Number(null) },
  { initial: '45px', converted: parseInt('45px', 10) },
  { initial: '12.5kg', converted: parseFloat('12.5kg') },
];

conversions.forEach((item, index) => {
  console.log(
    `3.${index + 1}) Початкове:`, item.initial, `(${typeof item.initial})`,
    '-> Результат:', item.converted, `(${typeof item.converted})`
  );
});

// ===== Завдання 4. Арифметичні операції =====
const strNum1 = '25';
const strNum2 = '5';

const num1 = Number(strNum1);
const num2 = Number(strNum2);

console.log('Сума:', num1 + num2);
console.log('Різниця:', num1 - num2);
console.log('Добуток:', num1 * num2);
console.log('"25" + "5" =', strNum1 + strNum2);

// ===== Завдання 5. Дослідження перетворення типів =====
console.log('Number("hello"):', Number('hello'));
console.log('Number(""):', Number(''));
console.log('Boolean("0"):', Boolean('0'));
console.log('Boolean(""):', Boolean(''));
console.log('String(null):', String(null));
console.log('"10" + 5:', '10' + 5);
console.log('"10" - 5:', '10' - 5);
console.log('typeof null:', typeof null);
