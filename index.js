

//kaam karana => time lagega
//promise => poora(resolve()) , nahi kreha(reject())
let myPromise = new Promise((resolve, reject) => {

    //kaam karana hai
    let name = "name"; //database se    null/undefined

    //name mil gaya hai
    if(name != null) {
        resolve("5. promise resolved");
    } else { //null
        reject("5.promise rejected");
    }

});


let myPromise2 = new Promise((resolve, reject) => {

  

    //kaam karana hai
    let name = null; //database se    null/undefined

    //name mil gaya hai
    if(name != null) {
        resolve("5. promise resolved -2");
    } else { //null
        reject("5.promise rejected -2");
    }

});
// myPromise.then((result) => {
//     console.log(result);
// })
// .catch((error) => {
//     console.log(error);

// })

//then-catch => async await

const func1 = async () => {

    try {

        const result = await myPromise;
        console.log(result)
        
    } catch (error) { //reject
        console.log(error)
        
    }
    
}

const func2 = async () => {

    try {

        const result = await myPromise2;
        console.log(result)
        
    } catch (error) { //reject
        console.log(error)
        
    }
    
}
const normal = () => {
    console.log("normal");
}

//PQ =>
//CQ => 

console.log("1");
console.log("2");

func2(); //promise

setTimeout(() => { console.log("3") }, 0)

console.log("4")

normal();

func1(); //promise

console.log("6")

//1, 2, 4, normal, 6, 5-reject-2, 5-resolved, 3