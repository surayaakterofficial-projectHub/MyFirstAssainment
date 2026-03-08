


  // ------------------- load kora soB product -------------------
  const Alldata = () => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => Mydata(data));
  };

  const Mydata = (products) => {
    const container = document.getElementById('My-container');
    container.innerHTML = '';

   const firstFour = products.slice(0, 3);
      firstFour.forEach(product => {
      const allProduct = document.createElement('div');
      allProduct.classList.add( 'card', 'relative', 'h-42', 'bg-base-300', 'shadow-lg', 
  'hover:shadow-xl', 'transition', 'duration-300',  'p-4', 'rounded-lg');

    
      allProduct.innerHTML = `
        <figure class="p-2">
          <img src="${product.image}" alt="${product.title}" class="h-32 object-contain mx-auto" />
        </figure>
        <div class="card-body">
          <h2 class="card-title text-sm">${product.title}</h2>
          <div class="badge badge-secondary w-fit mb-2">${product.category}</div>
          <p class="text-xs mt-2">${product.description.slice(0, 90)}...</p>
          <div class="flex justify-between items-center ">
            <div class="flex items-center gap-1 text-yellow-500">
              <i class="fa-solid fa-star"></i>
              <span class="font-semibold text-black">${product.rating.rate}</span>
              <span class="text-xs text-gray-400">(${product.rating.count})</span>
            </div>
            <div class="font-bold text-lg text-primary">$${product.price}</div>
          </div>
          <div class="flex gap-2 mt-4">
            <button id='myShoppingCard' class="btn btn-primary btn-sm">
              <i class="fa-solid fa-cart-shopping"></i> Add to Cart
            </button>
            <button class="btn btn-outline btn-sm details-btn">
              <i class="fa-solid fa-eye"></i> Details
            </button>
          </div>
          <!-- Overlay container -->
          <div class="details-overlay absolute top-0 left-0 w-full h-full bg-white bg-opacity-95 p-4 hidden z-50 overflow-auto"></div>
        </div>
      `;

      // ------------------------------------------------------------------//
      const detailsBtn = allProduct.querySelector('.details-btn');
      const overlay = allProduct.querySelector('.details-overlay');

      detailsBtn.addEventListener('click', async () => {
   const res = await fetch(`https://fakestoreapi.com/products/${product.id}`);
        const data = await res.json();

      
        overlay.innerHTML = `
          <div class="flex flex-col justify-between h-full">
            <div>
              <figure class="mb-4">
                <img src="${data.image}" class="h-48 object-contain mx-auto"/>
              </figure>
              <h2 class="font-bold text-lg mb-2">${data.title}</h2>
              <p class="text-xs text-gray-500 mb-1">${data.category}</p>
              <p class="text-sm mb-2">${data.description}</p>
            </div>
            <div class="flex justify-between items-center mt-4">
            
              <button class="btn btn-sm btn-primary">Add Cart</button>
              <button class="btn btn-outline btn-sm close-overlay">Close</button>
            </div>
          </div>
        `;

        
        overlay.classList.remove('hidden');

     
        overlay.querySelector('.close-overlay').addEventListener('click', () => {
          overlay.classList.add('hidden');
        });
      });

      container.appendChild(allProduct);
    });
  };

  Alldata();
