export const initialState = {

  name: "",

  email: "",

  phone: "",

  guests: "2",

  date: "",

  time: "",

  message: "",

};

export function reservationReducer(
  state,
  action
) {

  switch (action.type) {

    case "UPDATE_FIELD":

      return {
        ...state,

        [action.field]:
          action.value,
      };

    case "RESET":

      return initialState;

    default:

      return state;
  }
}