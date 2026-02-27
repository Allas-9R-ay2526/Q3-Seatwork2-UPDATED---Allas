// function for Discount Button
function budgetButton() {
    //declare variables
    let budgetButton = document.getElementById("userInput").value;
    // compute for the 20% discount
    let discountButton =  Number(budgetButton * 0.2).toFixed(2);
    
    //display output using JS method
    document.getElementById(`brands`).innerHTML =  `
     <div class="container text-center bg-secondary p-5 mt-4 w-50% rounded">
            <h2>Recomended Brands</h2>
            <button type="button" class="btn btn-primary bg-outline">Aser</button>
            <button type="button" class="btn btn-primary bg-outline">Asus</button>
            <button type="button" class="btn btn-primary bg-outline">Apple</button>
            <p>Eligible Discounts: <span class="badge bg-dark">$(discountedPromo)</span> </p>
            </div>
    `;


}

function placesButton(){
    document.getElementById(`location`).innerHTML = `
     <div class="container text-center bg-secondary p-5 mt-4 w-50% rounded">
         <h2>Store and Locations</h2>
            
        <img width="60%" src="https://cdn.shopify.com/s/files/1/0607/4771/0635/files/VillMan_whitered.png?height=628&pad_color=1e2d7d&v=1639545402&width=1200" >

        <p class="text-white">SM Mall of Asia (MOA): 2nd Floor, North Parking, Bay Area, Pasay City - 0917-532-8383 / 8351-1276</p>
               
        <p class="text-white">SM North EDSA (Annex): 5/F Cyberzone, Quezon City - 0917-532-8377 / 8441-8888</p>
               
        <p class="text-white">VMall Greenhills: 3rd Floor Food Court Area, San Juan City - 0917-532-5004 / 8241-0543</p>
               
        <p class="text-white">Makati - Glorieta 2: 3/F Glorieta 2, New Ayala Center, Makati City - 0917-532-8444 / 8816-7678</p>
               
        <p class="text-white">Market! Market!: Unit 432, 4th Floor, Fort Bonifacio, Taguig - 0917-879-3722 / 8889-9991</p>
            
        </div>
    
    `;

}

