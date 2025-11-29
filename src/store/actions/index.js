import Axios from 'axios';

// export * from './navbar.actions';

const getCred = () => {
  const username = localStorage.getItem('custom_app_uname');

  const pass = (username == 'admin') ? '' : 'DGFP1234#';
  const custom_auth = `${username}:${pass}`;
  return custom_auth;
};

export const apiDev = Axios.create({
  baseURL: process.env.REACT_APP_DHIS2_BASE_URL,
  withCredentials: true,
  // transformRequest: [
  //     (d, h) => {
  //         var cred = getCred();
  //         return h["Authorization"] =  `Basic ${btoa(cred)}`
  //     }
  // ],
  // headers: {
  //     Authorization: `Basic ${btoa(custom_auth)}`
  // }
});

export const axiosGeneral = (endpoint, method, data, changeBaseURL, withCred, headers) => {
  const url = (changeBaseURL) ? endpoint : process.env.REACT_APP_DHIS2_BASE_URL + endpoint;
  var withCred = withCred !== false;

  const opt = {
    method,
    url,
    withCredentials: withCred,
  };
  if (method === 'POST') {
    Object.assign(opt, {
      data,
    });
  }
  if (headers) {
    Object.assign(opt, {
      headers,
    });
  }
  return Axios(opt);
};
