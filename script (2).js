// Завдання 1. Створення масиву
{
    console.log("--- Завдання 1 ---");
    let colors = ["Червоний", "Синій", "Зелений", "Жовтий", "Чорний"];
    
    console.log("Весь масив:", colors);
    console.log("Перший елемент:", colors[0]);
    console.log("Третій елемент:", colors[2]);
    console.log("Останній елемент:", colors[colors.length - 1]);
    console.log("Кількість елементів:", colors.length);
}

// Завдання 2. Зміна елементів масиву
{
    console.log("\n--- Завдання 2 ---");
    let numbers = [10, 20, 30, 40, 50];
    
    numbers[0] = 100;
    numbers[2] = 300;
    
    console.log(numbers);
}

// Завдання 3. Додавання та видалення елементів
{
    console.log("\n--- Завдання 3 ---");
    let fruits = ["Apple", "Banana", "Orange"];
    
    fruits.push("Kiwi");
    console.log("1. Після push('Kiwi'):", fruits);
    
    fruits.unshift("Mango");
    console.log("2. Після unshift('Mango'):", fruits);
    
    fruits.pop();
    console.log("3. Після pop():", fruits);
    
    fruits.shift();
    console.log("4. Після shift():", fruits);
}

// Завдання 4. Перебір масиву
{
    console.log("\n--- Завдання 4 ---");
    let numbers = [5, 10, 15, 20, 25];
    let sum = 0;
    
    for (let num of numbers) {
        console.log(num);
        sum += num;
    }
    
    console.log("Сума:", sum);
}

// Завдання 5. Створення об’єкта
{
    console.log("\n--- Завдання 5 ---");
    let student = {
        name: "Олександр",      // Замініть на ваше ім'я
        surname: "Коваленко",   // Замініть на ваше прізвище
        age: 18,                // Замініть на ваш вік
        group: "КН-21",         // Замініть на вашу групу
        isStudent: true
    };
    
    console.log("Весь об'єкт:", student);
    console.log("Ім'я:", student.name);
    console.log("Прізвище:", student.surname);
    console.log("Вік:", student.age);
    console.log("Група:", student.group);
    console.log("Чи є студентом:", student.isStudent);
}

// Завдання 6. Робота з властивостями об’єкта
{
    console.log("\n--- Завдання 6 ---");
    let phone = {
        brand: "Apple",
        model: "iPhone 15",
        price: 30000
    };
    
    phone.model = "iPhone 16";
    phone.price = 35000;
    phone.color = "Black";
    phone.memory = 256;
    delete phone.price;
    
    console.log(phone);
}

// Завдання 7. Масив об’єктів
{
    console.log("\n--- Завдання 7 ---");
    let products = [
        { name: "Laptop", price: 25000 },
        { name: "Phone", price: 15000 },
        { name: "Monitor", price: 8000 }
    ];
    
    for (let product of products) {
        console.log(`${product.name} — ${product.price} грн`);
    }
}
