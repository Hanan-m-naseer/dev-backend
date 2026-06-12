const request = {
   body: {
      strCity: 'Dubai',
      strCityCode2: '001',
      strCityCode3: 'DXB',
      objCountry: { intPk: 1, strName: 'UAE' }
   }
};

const pgError = {
  message: 'duplicate key value violates unique constraint "tbl_city_vchr_city_name_fk_bint_country_id_ukey"',
  constraint: 'tbl_city_vchr_city_name_fk_bint_country_id_ukey',
  code: '23505'
};

const errorMap = { 'tbl_city_vchr_city_name_fk_bint_country_id_ukey': 'NAME_DUPLICATE' };

Object.keys(request.body).forEach(key => {
  if (request.body[key] === undefined) {
    delete request.body[key];
  }
});

const {
    strCity,
    strCityCode2,
    strCityCode3 = '',
    objCountry
} = request.body;

const errorCode = errorMap[pgError.constraint];

function createCityEntity({ strCity, objCountry, strCityCode2, strCityCode3 }) {
  return Object.freeze({
    getCityName: () => strCity,
    getCountryId: () => objCountry.intPk,
    getCityCode2: () => strCityCode2,
    getCityCode3: () => strCityCode3
  });
}

const cityEntity = createCityEntity({
  strCity,
  objCountry,
  strCityCode2,
  strCityCode3
});

let response = {};

Object.assign(response, {
  data: {
    city: cityEntity.getCityName(),
    countryId: cityEntity.getCountryId(),
    code2: cityEntity.getCityCode2()
  },
  error: errorCode ?? null
});

console.log(response);