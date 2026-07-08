
(async function getData(){

var element = await fetch("https://dummyjson.com/products");
var rana = await element.json();
var data = rana.products;

var myText ="";

     for(var i =0; i<data.length; i++){
         var cartoona=`
                       <div class="col-md-4 text-center mb-5">
                         <img src="${data[i].images[0]}" class= 'img-fluid'>
                          <h2>names: ${data[i].title}</h2>                 
                          <h2>category: ${data[i].category}</h2>         
                            <h5>price: ${data[i].price}</h5>         
                            <h5> stock:${data[i].stock}</h5>         
                            <h5>discount:${data[i].discountPercentage}</h5>         
                       </div>` 
                                ;
         
            myText=myText+cartoona;
        }
        document.querySelector(".test").innerHTML=myText;

})();




