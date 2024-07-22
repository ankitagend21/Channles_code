export const logError = (err: any): void => {
  console.log(err);
};

export const Api = (
  url: string,
  method: string,
  headers: Record<string, string> = {},
  body?: object,
): Promise<any> =>
  new Promise(async (resolve, reject) => {
    let options: RequestInit = {
      method,
      headers: {
        accept: 'application/json',
        'Content-Type': 'application/json',
        ...headers,
      },
    };
    if (body) {
      options = {...options, body: JSON.stringify(body)};
    }
    try {
      const response = await fetch(url, options);
      const json = await response.json();

      if (json.status) {
        if (json.status.toUpperCase() === 'ERROR') {
          reject(json.reason);
        } else {
          json.response && resolve(json.response);
        }
      } else {
        resolve(json);
      }
    } catch (error) {
      logError(error);
      reject(error);
    }
  });

declare global {
  var Api: (
    url: string,
    method: string,
    headers?: Record<string, string>,
    body?: object,
  ) => Promise<any>;
  var logError: (err: any) => void;
}

global.Api = Api;
global.logError = logError;
