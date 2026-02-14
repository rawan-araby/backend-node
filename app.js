
const yargs = require("yargs")
const data100 =require("./data100")

yargs.command({
  command: "add",
  describe: "Add an item",
  builder: {
     id: {describe:"id number", demandOtion: true, type:"number"},
    fname: { describe: "first name", demandOption: true, type: "string" },
    lname: { describe: "last name", demandOption: true, type: "string" },
     age: {describe:"person's age", demandOtion: true, type:"number"},
    city: {describe:"city", demandOption: true, type:"string"} 
  },
  handler: (x) => {
   
    data100.addPerson(x.id , x.fname , x.lname , x.age , x.city)
    
  }
})
//yargs.parse()


yargs.command({
    command: "read",
    discrebe: "to read an item",
    builder:{
        id:{describe:"id number" , demandOption: false , type: "number"}
    },
    handler: (x)=>{
        data100.readData(x.id)
    }

})
yargs.parse()
     
yargs.command({
    command: "delete",
    describe: "delete an item",
    handler: (x)=>{
        data100.deleteData(x.id)
    }
})
//yargs.parse()

yargs.command({
    command:"list" ,
    describe:"to list data",
    handler: () =>{
        data100.listData()
    }

})
yargs.parse()






