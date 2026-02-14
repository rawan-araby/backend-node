
const fs =require("fs")
const addPerson =(id , fname , lname , age , city ) => {
    const allData= loadInfo()
    console.log("before push:",allData)

    allData.push({
        id:id,
        fname:fname,
        lname:lname,
        age:age,
        city:city
    })
    console.log("after push",allData)
   saveData(allData)

}

const loadInfo =() => {
    try{
    const dataJson = fs.readFileSync("data15.json").toString()
    return JSON.parse(dataJson)
    }
    catch{
        return []
    } 
   
}

const saveData = (allData) => {
    const allDataJson = JSON.stringify(allData)
    fs.writeFileSync("data15.json",allDataJson)
}

const readData = (id)=> {
 const allData= loadInfo()
    const itemNeeded = allData.find ((obj)=>{
        return obj.id == id
    })
if(id){
    if(itemNeeded){
        console.log(itemNeeded)
    }else{
        console.log("ID NEEDED NOT FOND")
    }
}else{
    console.log(allData)
}
}

const deleteData = (id) =>{
    const allData= loadInfo() 
    const dataToKeep = allData.filter((obj)=>{
        return obj.id !== id
    })
    if(id){
        saveData(dataToKeep)
    }else{
        fs.writeFileSync("data15.json" , "[]")
        console.log("ALL DATA DELETED")

    }
}

const listData = ()=>{
    const allData= loadInfo()
    allData.forEach((obj) =>{
        console.log(obj.fname , obj.lname)
    })
}

module.exports = {
    addPerson,
    readData,
    deleteData,
    listData

}