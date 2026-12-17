import { GoogleSpreadsheet } from 'google-spreadsheet';
import { secret } from '../../env';
import { setTitle } from './sheetStore';
import { env } from 'process';

const SPREADSHEET_ID = secret(
  'REACT_APP_SPREADSHEET_ID',
  env as unknown as Env,
);
//const SHEET_ID = secret('REACT_APP_SHEET_ID', env as unknown as Env) || 0;
const CLIENT_EMAIL =
  secret('REACT_APP_GOOGLE_CLIENT_EMAIL', env as unknown as Env) || '';
const PRIVATE_KEY =
  secret('REACT_APP_GOOGLE_SERVICE_PRIVATE_KEY', env as unknown as Env) || '';

const doc = new GoogleSpreadsheet(SPREADSHEET_ID);
const title = 'experiences';

export const getSheetData = async () => {
  try {
    await doc.useServiceAccountAuth({
      client_email: CLIENT_EMAIL,
      private_key: PRIVATE_KEY,
    });
    await doc.loadInfo();
    setTitle(doc.title);

    //return doc.sheetsById[SHEET_ID];
    //return doc.sheetsByIndex[0];
    return doc.sheetsByTitle[title];
  } catch (e) {
    console.error('Error: ', e);
  }
};

export const columns = [
  {
    Header: 'From',
    accessor: 'from',
  },
  {
    Header: 'To',
    accessor: 'to',
  },
  {
    Header: 'Company',
    accessor: 'company',
  },
  {
    Header: 'Job title',
    accessor: 'job_title',
  },
  {
    Header: 'City',
    accessor: 'city',
  },
];
