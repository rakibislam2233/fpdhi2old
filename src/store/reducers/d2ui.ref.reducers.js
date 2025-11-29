const initialState = {
    d2ui: {},
    userDataViewZillaCode: {}
};

const d2uiReference = (state = initialState, action) => {
    switch (action.type) {
        case "ADD_D2_UI_REFERENCE": {
            // console.log(action);
            return Object.assign({}, action.d2ui)
        }

        case "GET_D2_UI_REFERENCE": {
            return {
                ...state
            }
        }
        case "GET_D2_USER_DATAVIEW_UPAZILA_FULFILLED": {
            var d = action.payload.data.organisationUnits;
            var upazilaCode = '';
            if (d.length) {
                let c = d[0].code;
                upazilaCode = c[2] + c[3];
            } else {
                upazilaCode = 'Empty';
            }
            return {
                ...state,
                userDataViewZillaCode: upazilaCode
            }
        }

        default:
            return state;
    }
}

export default d2uiReference;