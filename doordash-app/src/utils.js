const checkResponse = (response, errorMessage) => {
  if (!response.ok) {
    throw new Error(errorMessage);
  }
  return response;
};

export const login = (credentials) => {
  const params = new URLSearchParams({
    username: credentials.username,
    password: credentials.password,
  });

  return fetch(`/login?${params.toString()}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  }).then((response) => checkResponse(response, 'Fail to log in'));
};

export const signup = (data) =>
  fetch('/signup', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  }).then((response) => checkResponse(response, 'Fail to sign up'));

export const getMenus = (restaurantId) =>
  fetch(`/restaurant/${restaurantId}/menu`)
    .then((response) => checkResponse(response, 'Fail to get menus'))
    .then((response) => response.json());

export const getRestaurants = () =>
  fetch('/restaurants/menu')
    .then((response) => checkResponse(response, 'Fail to get restaurants'))
    .then((response) => response.json());

export const getCart = () =>
  fetch('/cart')
    .then((response) => checkResponse(response, 'Fail to get shopping cart data'))
    .then((response) => response.json());

export const checkout = () =>
  fetch('/cart/checkout', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  }).then((response) => checkResponse(response, 'Fail to checkout'));

export const addItemToCart = (itemId) =>
  fetch('/cart', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      menu_id: itemId,
    }),
  }).then((response) =>
    checkResponse(response, 'Fail to add menu item to shopping cart')
  );
