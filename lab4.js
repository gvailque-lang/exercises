// declaring an object with name myFavouriteCommute
let myPools = ["community pool", "school pool", "hotel pool", "private pool", "ocean pool", "lake pool"];
let myFavouritePool = {
    type: "Olympic-size pool",
    color: "blue",
    lanes: 8,
    hasChairs: true,
    swimmers: ["Liam", "Sofia", "Carlos"]
 };
   let megaSentence;

 megaSentence = "<p>My two favorite pools from the array are: " + myPools[0] + " and " + myPools[3] + ".</p>";

 megaSentence = megaSentence + "<p>My favorite pool has the following characteristics: type - " 
    + myFavouritePool.type + ", color - " + myFavouritePool.color 
    + ", number of lanes - " + myFavouritePool.lanes 
    + ", and one of the swimmers is " + myFavouritePool.swimmers[1] + ".</p>";

 $("#output").html(megaSentence);