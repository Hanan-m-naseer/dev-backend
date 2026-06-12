
const cityRows = [
  { intPk: 1, strCity: '  Dubai  ', intCountryId: 1, datCreatedBy: new Date('2024-01-01'), datModifiedBy: null },
  { intPk: 2, strCity: ' Abu Dhabi', intCountryId: 1, datCreatedBy: new Date('2024-02-01'), datModifiedBy: new Date('2024-03-01') },
  { intPk: 3, strCity: 'Sharjah  ', intCountryId: 2, datCreatedBy: new Date('2024-01-15'), datModifiedBy: null },
  { intPk: 4, strCity: 'Ajman',     intCountryId: 2, datCreatedBy: new Date('2023-12-01'), datModifiedBy: null }
];

//1
const trimmed = cityRows.map((row)=>{
    return row.strCity.trim();
 
});
console.log(trimmed);

//2
const country1Cities = cityRows.filter((row)=>{
    return row.intCountryId === 1;
});
console.log(country1Cities);

//3
const sharjah = cityRows.find((row)=>{
  return row.intPk ===3;  
});
console.log(sharjah);

//4
const anyModified = cityRows.some((row)=>{
  return row.datModifiedBy!==null; 
});
console.log(anyModified);

//5
const lookup = cityRows.reduce((acc,row)=>{
  acc[row.intPk]=row.strCity.trim();
  return acc;
},{});
console.log(lookup);

//6
let arrParams = [];
let intPos = 1;
let strWhere = " c.chr_document_status='N' ";
const intFilterCountry = 1;
const strFilterCity = 'dub';
strWhere += ` AND c.fk_bint_country_id = $${intPos}`;
arrParams.push(intFilterCountry);
intPos++;

strWhere += ` AND c.vchr_city_name ILIKE $${intPos}`;
arrParams.push(`%${strFilterCity}%`);
intPos++;

console.log(strWhere);
console.log(arrParams);

