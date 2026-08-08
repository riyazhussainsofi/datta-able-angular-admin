import packageInfo from '../../package.json';

export const environment = {

  production: false,

  appVersion:
    packageInfo.version,

  apiUrl:
    'https://localhost:7178/api'

};