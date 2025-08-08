let shoppingList = []
shoppingList.push("milk", "bread", "Apples")



function replacing(){
    let newList = []
    shoppingList.forEach(element => {
    if(element === "bread"){
        newList.push( "Banana", "Eggs")
    }

    else{
        newList.push(element)
    }
});
shoppingList = newList
}

function findingMilk(){
    let value
    shoppingList.forEach((item, index)=>{
        if (item === 'milk'){
            value = index
        }
    })

    return value
}

function inserting(){
    let newList = []
    shoppingList.forEach(item=>{
        newList.push(item)
        if(item === 'Banana'){
            newList.push('Carrots', 'Lettuce')
        }
    })
    shoppingList= newList
}

function combiningLists(){
    shoppingList=shoppingList.concat(newList)
    console.log(shoppingList)
    shoppingList=shoppingList.concat(newList)
    console.log(shoppingList)
}



replacing()
console.log(shoppingList.pop(shoppingList.length-1))
shoppingList.sort()
inserting()
let newList = ['Juice', "Pop"]
combiningLists()

