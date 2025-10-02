//Promise
const myPromise = new Promise( resolve,reject) => {
   // resolve('Promise resolved successfully!');
   reject('Promise rejected!');


}
myPromise.then(message) =>{
    console.log (message);

},(error) =>{
    console.log error
}