// async function test() {

//   try {
//     console.log('START');
//     await Promise.reject(
//         console.log('DB Failed'),
//       new Error('DB Failed')
//     );

//     console.log('SUCCESS');

//   } catch(error) {

//     console.log('ERROR');

//   }

//   console.log('END');
// }

// test();

async function test() {

  try {
    console.log('start')
    const data = getRegionUsecase();
    

    console.log(data);

  } catch(error) {

    console.log('catch error');

  }
}

async function getRegionUsecase() {
  console.log('usecase')
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject(new Error('DB Failed'));
    }, 1000);
    
  });

}

test(); 