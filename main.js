function safeParse(jsonStr) {
  try {
    const data = JSON.parse(jsonStr);
    return { ok: true, data };
  } catch (error) {
    return { ok: false, error: error.message };
  }
}

Promise.resolve(2)
  .then((value) => {
    console.log("then1:", value);
    return value * 3;
  })
  .then((value) => {
    console.log("then2:", value);
    throw new Error("сломалось");
  })
  .then((value) => {
    console.log("then3:", value);
  })
  .catch((error) => {
    console.error("catch:", error.message);
  })
  .finally(() => {
    console.log("Код завершил работу");
  });

function makeDinner(hasIngredients) {
  if (hasIngredients) {
    console.log("Пицца готовится");
  } else {
    console.log("Нет ингредиентов");
  }
}

async function processOrder(orderJson) {
  const result = safeParse(orderJson);

  if (!result.ok) {
    console.error("Ошибка JSON:", result.error);
    return;
  }

  makeDinner(result.data.hasIngredients);
}

processOrder('{"hasIngredients": true}');
processOrder('{bad json}');
processOrder('{"hasIngredients": false}');

const acceptOrder = (order) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!order.name) {
        reject("Нет имени клиента");
      } else {
        resolve({ ...order, accepted: true });
      }
    }, 1000);
  });

const cookOrder = (order) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (order.hasIngredients === false) {
        reject("Нет ингредиентов");
      } else {
        resolve({ ...order, cooked: true });
      }
    }, 2000);
  });

const deliverOrder = (order) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!order.address) {
        reject("Нет адреса доставки");
      } else {
        resolve({ ...order, delivered: true });
      }
    }, 1500);
  });

const fullOrderJson = `{
  "name": "Beka",
  "hasIngredients": true,
  "address": "Geeks Academy"
}`;

async function runApp() {
  const parsed = safeParse(fullOrderJson);

  if (!parsed.ok) {
    console.error("Ошибка заказа:", parsed.error);
    return;
  }

  try {
    const accepted = await acceptOrder(parsed.data);
    console.log("Принят", accepted);

    const cooked = await cookOrder(accepted);
    console.log("Приготовлен", cooked);

    const delivered = await deliverOrder(cooked);
    console.log("Доставлен", delivered);
  } catch (error) {
    console.error("Ошибка процесса:", error);
  } finally {
    console.log("Приложение завершило работу");
  }
}

runApp();