const initialState = {
    toggleOpen: false
};

const navbar = (state = initialState, action) => {
    switch (action.type) {
        case "TOGGLE_NAVBAR":
            {
                return {
                    ...state,
                    toggleOpen: !state.toggleOpen
                }
            }

        default:
            return state;
    }
}

export default navbar;