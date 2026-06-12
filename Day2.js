const pgError = {
  message: 'duplicate key value violates unique constraint "tbl_city_vchr_city_name_fk_bint_country_id_ukey"',
  constraint: 'tbl_city_vchr_city_name_fk_bint_country_id_ukey',
  code: '23505'
};


const errorMap = { 'tbl_city_vchr_city_name_fk_bint_country_id_ukey': 'NAME_DUPLICATE' };
const userCode = errorMap[pgError.constraint]; 
console.log(userCode);


const requestBody = {
  strCity: 'Dubai',
  objCountry: { intPk: 1, strName: 'UAE' },
  intStateId: null,
  strCityCode2: 'DXB'
};

const { strCity, objCountry, intStateId, strCityCode2, strCityCode3=''} = requestBody;

console.log(strCity);
console.log(strCityCode3);


// 3. Create a frozen entity for a 'region' concept
//    Must have getRegionName() and getCountryId()
//    Must throw an errHandler if strRegionName is empty
function createRegionEntity({ strRegionName = '', objCountry = { intPk: 0 } } = {}) {
   return Object.freeze({
    getRegionName() {
      if (!strRegionName) {
        throw new Error('Region name is required');
      }
      return strRegionName;
    },
    getCountryId() {
      return objCountry.intPk;
    }
  });
}
console.log(createRegionEntity({ strRegionName: '', objCountry: { intPk: 1 } }));


// 4. Use Object.keys().length to check if an object is empty
const maybeEmpty = {};
const isObjectEmpty = Object.keys(maybeEmpty).length===0;
console.log(isObjectEmpty);

//5. Invert an object using Object.entries() and reduce()
const original = { strCity: 'vchr_city_name', strCode: 'chr_city_code_2' };

const inverted = Object.entries(original).reduce((acc, [key, value]) => {
  acc[value] = key;
  return acc;
}, {});
console.log(inverted);
