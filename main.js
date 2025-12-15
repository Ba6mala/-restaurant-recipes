let div = document.querySelector(".box");
let input = document.querySelector("input");

input.addEventListener(("input"), () => {
    let value = input.value;
    let link = `https://dummyjson.com/recipes/search?q=${value}`;
    getData(link);
});

function getData(URL) {
    div.innerHTML= "";
    let request = new XMLHttpRequest();
    request.open("GET", URL, true);
    request.send();
    request.onload = function(){
        if(request.readyState==4 && request.status==200){
            let dataJson = JSON.parse(request.responseText);
            let dataFood = dataJson.recipes;
            dataFood.forEach((element) => {
                div.innerHTML+= `
                    <div class="card">
                        <img src="${element.image}" alt="food">
                        <div class="textCard">
                            <h4>${element.name}</h4>
                            <p><span>Ingredients:</span> ${element.instructions}</p>
                            <a href="#">See Recipe ></a>
                        </div>
                    </div>
                `;
                
            });

        }
    }
} getData("https://dummyjson.com/recipes");