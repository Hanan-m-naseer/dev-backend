// // Exercise 1: Convert this callback-style function to async/await
// function getCityCallback(intPk, callback) {
//   client.query('SELECT * FROM tbl_city WHERE pk_bint_city_id = $1', [intPk], (err, result) => {
//     if (err) callback(err, null);
//     else callback(null, result.rows[0]);
//   });
// }

// async function getCity(intPk) {
//   try {
//     const result = await client.query('SELECT * FROM tbl_city WHERE pk_bint_city_id = $1', [intPk]);
//     return result.rows[0];
//   } catch (error) {
//     console.error('Error fetching city:', error);
//     throw error;
//   }
// };


// function getCity(intPK){
//   return new Promise((resolve, reject) => {
//     client.query('SELECT * FROM tbl_city WHERE pk_bint_city_id = $1', [intPK], (err, result) => {
//       if (err) reject(err);
//       else resolve(result.rows[0]);
//     });
//   });
// }



// // Exercise 4: Rewrite this sequential code to run in parallel
// async function loadFormData(strConnection) {
//   const cities    = await getCities(strConnection);
//   const countries = await getCountries(strConnection);
//   const currencies = await getCurrencies(strConnection);
//   return { cities, countries, currencies };
// }

// const [cities, countries, currencies] = await Promise.all([
//   getCities(strConnection),
//   getCountries(strConnection),
//   getCurrencies(strConnection)
// ]);


// const cities1 = getCities(strConnection);
// const countries1 = getCountries(strConnection);
// const currencies1 = getCurrencies(strConnection);


// const [cities, countries, currencies] = await Promise.all([
//   cities1,
//   countries1,
//   currencies1
// ]);
//  console.log(cities, countries, currencies);
function query(sql, params, callback) {
  setTimeout(() => {

    if (sql.includes("customer")) {
      return callback(null, {
        rows: [{ id: 1, name: "Hanan", city_id: 101 }]
      });
    }

    if (sql.includes("city")) {
      return callback(null, {
        rows: [{ id: 101, name: "Calicut", country_id: 500 }]
      });
    }

    if (sql.includes("country")) {
      return callback(null, {
        rows: [{ id: 500, name: "India", currency_id: 900 }]
      });
    }

    if (sql.includes("currency")) {
      return callback(null, {
        rows: [{ id: 900, name: "INR" }]
      });
    }

    callback("Unknown query", null);

  }, 300);
}



// function getData(callback){
//     setTimeout(() => {
//         callback("data received");
//     },1000);
    
// }

// getData((result)=>{
//     console.log(result);
// })


// function getData(){
//     return new Promise((resolve,reject) => {
//         setTimeout(()=>{
//             resolve("data recieved");
//         },1000);

        
//     });
// }

// getData().then((value)=>{
//     console.log(value);
// })







// async function main(){
//     const result = await getData();
//     console.log(result)
// }

// main();



// function add(a,b){
//     return a+b;
// }
// console.log(add(2,3));

// function add(a,b){
//     return new Promise((resolve,reject) => {
//         setTimeout(()=>{
//             resolve(a+b);
//             },1000);
        
//     });
// }

// add(1,4).then((value)=>{
//     return value;
    
// })
// .then((value)=>{
//     return value + 5;
  
// })
// .then((value)=>{

//     console.log(value);
// });


const client = {
  query(sql, params, callback) {
    if (sql.includes("tbl_city")) {
      callback(null, {
        rows: [
          {
            pk_bint_city_id: 1,
            str_city: "Dubai",
            fk_bint_country_id: 100
          }
        ]
      });
    } else {
      callback(null, {
        rows: [
          {
            pk_bint_country_id: 100,
            str_country: "UAE"
          }
        ]
      });
    }
  }
};

//1. Using Callback

function getCityCallback(intPk, callback) {
  client.query(
    'SELECT * FROM tbl_city WHERE pk_bint_city_id = $1',
    [intPk],
    (err, result) => {
      if (err) callback(err, null);
      

      const city = result.rows[0];

      client.query(
        'SELECT * FROM tbl_country WHERE pk_bint_country_id = $1',
        [city.pk_bint_country_id],
        (err, result) => {
          if (err) callback(err, null);
          

          const country = result.rows[0];
          
          callback(null,{
              city,country
          });
        }
      );
    }
  );
}
getCityCallback(1, (err, data) => {
  if (err) {
    console.error("ERROR:", err);
    return;
  }

  console.log("RESULT:", data);
});



// 2 async/await
async function getCity(intPk) {
  
    const resultCity = await client.query('SELECT * FROM tbl_city WHERE pk_bint_city_id = $1', [intPk]);
    const city = resultCity.rows[0];
    
    const resultCountry = await client.query('SELECT * FROM tbl_country WHERE pk_bint_country_id = $1',
    [city.pk_bint_country_id]);
    const country = resultCountry.rows[0];
    
    return{
        city,
        country
    }
};

getCity(1)
  .then((data) => {
    console.log("RESULT:", data);
  })
  .catch((err) => {
    console.error(err);
  });



// 3 promise 
function getCity(intPk) {
  return new Promise((resolve, reject) => {
    client.query(
      'SELECT * FROM tbl_city WHERE pk_bint_city_id = $1',[intPk],
      (err, resultCity) => {
        if (err) return reject(err);

        const city = resultCity.rows[0];

        client.query(
          'SELECT * FROM tbl_country WHERE pk_bint_country_id = $1',
          [city.pk_bint_country_id],
          (err, resultCountry) => {
            if (err) return reject(err);

            const country = resultCountry.rows[0];

            resolve({
              city,
              country
            });
          }
        );
      }
    );
  });
}

getCity(1)
  .then((data) => {
    console.log("RESULT:", data);
  })
  .catch((err) => {
    console.error("ERROR:", err);
  });

  // async function a(){
//     return "a";
// }
// async function b(){
//     return "b";
// }
// async function c(){
//     return "c";
// }

// const arrFunc = [a(),b(),c()];

// const result = await Promise.all(arrFunc);
// console.log(result);

// const resultA = result[0];
// const resultB = result[1];
// const resultC = result[2];

// console.log(resultA,resultB,resultC);



// function getUser(callback) {
//   callback(null, {
//     id: 1,
//     roleId: 5
//   });
// }

// function getRole(roleId, callback) {
//   callback(null, {
//     id: 5,
//     role: "Admin"
//   });
// }

// getUser((err, user) => {
//   getRole(user.roleId, (err, role) => {
//     console.log(role.role);
//   });
// });



function getUser(id){
    return new Promise((resolve,reject) =>{
        const user = {
            id:1,
            name:"hanan"
        }
    });
    resolve(user);
  
}
function getRole(roleId) {
  return new Promise((resolve, reject) => {

    const role = {
      id: 5,
      role: "Admin"
    };

    resolve(role);

  });
}

getUser(1)
  .then(user => {
    return getRole(user.roleId);
  })
  .then(role => {
    console.log(role.role);
  })
  .catch(err => {
    console.log(err);
  });