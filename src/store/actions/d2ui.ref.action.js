import {
    apiDev
} from './';

export function addD2uiReference(d2uireference) {
    console.log(d2uireference);
    return async dispatch => {
        return dispatch({
            type: 'ADD_D2_UI_REFERENCE',
            d2ui: d2uireference
        })
    }
};

export function getD2uiReference() {
    return dispatch => {
        return dispatch({
            type: 'GET_D2_UI_REFERENCE'
        })
    }
}

export function getD2Upazila() {
    return dispatch => {
        return dispatch({
            type: 'GET_D2_USER_DATAVIEW_UPAZILA',
            payload: apiDev.get('/api/organisationUnits?userDataViewOnly=true&level=3&fields=id,name,code,displayName&paging=false')
        })
    }
}