'use strict';

// 1
{
  const numbers = [5, 1, 4, 2, 3];

  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  console.log(sum);
}

// 2
{
  const todoList = ['კოდის დაწერა', 'ვარჯიში'];

  todoList.push('გიტარაზე დაკვრა');
  console.log(todoList);

  console.log('დასრულებული:', todoList.pop());
}

// 3
{
  const prices = [241, 332, 190, 210, 775];

  const forSale = prices.map((el) => el * 0.9);
  console.log(forSale);
}

// 4
{
  const numbers = [5, 1, 4, 2, 3, 7, 12, 31, 32, 5, 87, 56, 14];

  const evenNums = numbers.filter((num) => !(num % 2));
  console.log(evenNums);
}

// 5
{
  const products = [
    { name: 'Phone', price: 80 },
    { name: 'Laptop', price: 500 },
    { name: 'Mouse', price: 50 },
    { name: 'Keyboard', price: 120 },
  ];

  const expensiveProduct = products.find((el) => el.price > 100);
  console.log(expensiveProduct);
}

// 6
{
  const cart = [
    {
      name: 'Laptop',
      price: 1200,
    },
    {
      name: 'Mouse',
      price: 50,
    },
    {
      name: 'Keyboard',
      price: 100,
    },
    {
      name: 'Headphones',
      price: 150,
    },
  ];

  const sum = cart.reduce((acc, cur) => acc + cur.price, 0);
  console.log(sum);
}

// 7
{
  const names = ['გიორგი', 'ლუკა', 'ანა', 'ნინო', 'საბა', 'მარიამი'];
  const numbers = [45, 12, 89, 3, 27, 6, 100, 1];

  console.log('სახელები:', names.sort());
  console.log(
    'რიცხვები:',
    numbers.sort((a, b) => a - b),
  );
}

// 8
{
  const letters = ['a', 'b', 'c', 'd', 'e'];
  letters.reverse();

  console.log(letters);
}

// 9
{
  const cart = ['ტელეფონი', 'ლეპტოპი', 'კლავიატურა'];

  const checkItems = function (item) {
    if (cart.includes(item)) {
      console.log(`პროდუქტი არის ${cart.indexOf(item)} პოზიციაზე`);
    } else {
      console.log('ეს პროდუქტი არ არსებობს');
    }
  };

  checkItems('ლეპტოპი');
  checkItems('კამერა');
}

// 10
{
  const products = [
    {
      name: 'ტელეფონი',
      inStock: true,
    },
    {
      name: 'ლეპტოპი',
      inStock: false,
    },
    {
      name: 'კლავიატურა',
      inStock: true,
    },
    {
      name: 'მაუსი',
      inStock: true,
    },
  ];

  const outOfStock = products.some((el) => !el.inStock);
  const inStock = products.every((el) => el.inStock);

  console.log(outOfStock, inStock);
}

// 11
{
  const queue = ['გიორგი', 'ლუკა', 'ანა', 'ნინო', 'საბა', 'მარიამი'];
  queue.splice(1, 1);
  console.log(queue);

  queue.splice(2, 0, 'ჯემალი');
  console.log(queue);
}

// 12
{
  const categories = [
    ['ტექნიკა', 'ტელეფონები', 'ლეპტოპები'],
    ['ტანსაცმელი', 'ფეხსაცმელი'],
    ['საკვები', 'ხილი', 'ბოსტნეული'],
  ];

  const sentences = [
    'მე ვსწავლობ JavaScript-ს',
    'დღეს კარგი ამინდია',
    'პროგრამირება ძალიან საინტერესოა',
  ];

  const flattened = categories.flat();
  console.log(flattened);

  const sentencesFlat = sentences.flatMap((el) => el.split(' '));
  console.log(sentencesFlat);
}

// 13
{
  const ingredients = [
    'პომიდორი',
    'ყველი',
    'ხახვი',
    'სოკო',
    'ბაზილიკი',
    'ზეთი',
  ];

  const recipe = ingredients.join(', ');

  console.log(recipe);
}

// 14
{
  const nums = Array.from({ length: 10 }, (_, i) => i + 1);

  console.log(nums);
}

// 15
{
  const cart = [
    {
      name: 'ტელეფონი',
      price: 800,
      inStock: true,
    },
    {
      name: 'ლეპტოპი',
      price: 1500,
      inStock: false,
    },
    {
      name: 'ყურსასმენი',
      price: 200,
      inStock: true,
    },
    {
      name: 'კლავიატურა',
      price: 120,
      inStock: true,
    },
  ];

  const result = cart
    .filter((el) => el.inStock)
    .map((num) => num.price * 0.9)
    .reduce((acc, cur) => acc + cur, 0);

  console.log(result);
}
