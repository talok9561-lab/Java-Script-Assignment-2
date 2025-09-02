// js objects

var user = {
Name :"Alok",
age : "19",
profession :"Developer",
Hobbies : ["reading ", "coading"]

}

for (var key in user)

    console.log(key, ";", user [key]);

    function cars (model , make , year){
        this. model = model;
        this . mAake = make;
        this . year = year;
    }
    const car = new cars ('Eagle' , 'Talon Tsi' , 1993);
    console.log(car);
console.log(car.model);
console.log(car.model);

class rectangle {

Constructor(height , width){


this.height = height;
this.width = width; 

}
}
const square = new rectangle (10 , 10);
console.log(square);





