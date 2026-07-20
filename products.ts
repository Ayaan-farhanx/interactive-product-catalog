interface ProductData {

    id:number;
    price:number;
    rating:number;
    brand:string;
    name:string;

}



class Product implements ProductData {


    id:number;
    price:number;
    rating:number;
    brand:string;
    name:string;



    constructor(
        id:number,
        price:number,
        rating:number,
        brand:string,
        name:string
    ){

        this.id = id;
        this.price = price;
        this.rating = rating;
        this.brand = brand;
        this.name = name;

    }



    getFullName():string {

        return `${this.brand} ${this.name}`;

    }

}




const products: Product[] = [


new Product(
    1,
    65.09,
    4.7,
    "Under Armour",
    "Charged Assert 8 Running Shoe"
),


new Product(
    2,
    239.89,
    4.6,
    "Nike",
    "Jordan 1 Mid Igloo"
),


new Product(
    3,
    49.79,
    4.3,
    "Puma",
    "Roma Basic Sneaker"
),


new Product(
    4,
    47.98,
    4.7,
    "Adidas",
    "Grand Court Sneaker"
),


new Product(
    5,
    80,
    1,
    "Nike",
    "Phantom GT Academy Flyease"
),


new Product(
    6,
    49.99,
    4.8,
    "Crocs",
    "Classic Clog"
)


];





const searchInput =
document.querySelector("#search") as HTMLInputElement;


const ratingSelect =
document.querySelector("#rating") as HTMLSelectElement;


const priceSelect =
document.querySelector("#price") as HTMLSelectElement;


const sortSelect =
document.querySelector("#sort") as HTMLSelectElement;


const productContainer =
document.querySelector("#products") as HTMLDivElement;


const count =
document.querySelector("#count") as HTMLParagraphElement;





function getSelectedBrands():string[] {


    const checked =
    document.querySelectorAll(
        ".brands input:checked"
    );


    return Array.from(checked).map(
        item => (item as HTMLInputElement).value
    );

}





function filterProducts():Product[] {


    let filtered =
    products.filter(product => {


        return (

        product.rating >= Number(ratingSelect.value)

        &&

        product.price <= Number(priceSelect.value)

        &&

        getSelectedBrands()
        .includes(product.brand)

        &&

        product.getFullName()
        .toLowerCase()
        .includes(
            searchInput.value.toLowerCase()
        )

        );


    });



    return sortProducts(filtered);

}






function sortProducts(items:Product[]):Product[] {


    switch(sortSelect.value){


        case "priceLow":

            return items.sort(
                (a,b)=>a.price-b.price
            );


        case "priceHigh":

            return items.sort(
                (a,b)=>b.price-a.price
            );


        case "rating":

            return items.sort(
                (a,b)=>b.rating-a.rating
            );


        default:

            return items;

    }


}






function displayProducts(){


    const filtered =
    filterProducts();


    productContainer.innerHTML = "";



    count.textContent =
    `Showing ${filtered.length} products`;



    filtered.forEach(product => {


        const card =
        document.createElement("div");


        card.className = "card";



        card.innerHTML = `

        <h2>${product.brand}</h2>

        <p>${product.name}</p>

        <p>
        Price: $${product.price}
        </p>

        <p>
        Rating: ⭐ ${product.rating}
        </p>

        `;



        productContainer.appendChild(card);



    });


}






document
.querySelectorAll("input, select")
.forEach(element => {


    element.addEventListener(
        "change",
        displayProducts
    );


    element.addEventListener(
        "input",
        displayProducts
    );


});





displayProducts();


export {};