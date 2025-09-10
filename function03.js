function outer(){
    var money=50;
    function inner(){
        var a=10;
        console.log(a);
        console.log(money);
    }
    return inner;
}
var x=outer();
x()
// ab yha pe money ko print nhi hona chahiye tha error dena chaiye tha but aise hoga nhi yha pe
// clouser fxn ka concept ayega-that is aap jab kissi fxn ke andar fxn return kar rahe ho then
// wo fxn apne parent variable ka reference leke ayega.....




