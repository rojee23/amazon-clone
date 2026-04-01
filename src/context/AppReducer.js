// Calculate total price of all items in the basket
export const getBasketTotal = (basket) =>
  basket.reduce((amount, item) => {
    return item.price + amount; // Add each item's price to the total
  }, 0);

// Initial global state for the app
export const initialState = {
  basket: [], // Shopping basket starts empty
  user: null, // No user logged in initially
};

// Reducer function that updates global state based on action type
const AppReducer = (state = initialState, action) => {
  switch (action.type) {
    case "SET_USER":
      return {
        ...state,
        user: action.user, // Save user data (or null on logout)
      };

      case "ADD_TO_BASKET":
      return {
        ...state,
        basket: [...state.basket, action.item], // Add item to basket array
      };

    case "REMOVE_FROM_BASKET":
      return {
        ...state,
        basket: state.basket.filter((item) => item.id !== action.id),
      };

    // Empty the entire basket (used after payment)
    case "EMPTY_BASKET":
      return {
        ...state,
        basket: [],
      };

    // Default: return current state if action type is unknown
    default:
      return state;
  }
};

export default AppReducer;
