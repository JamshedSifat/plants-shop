const cartBtn = document.getElementsByClassName('btn-items');

for (const btn of cartBtn) {
    btn.addEventListener('click', function () {
       const productImg = btn.parentNode.parentNode.parentNode.childNodes[1].childNodes[1].src;

       const productTitle = btn.parentNode.parentNode.childNodes[1].innerText;

       const productPrice = btn.parentNode.parentNode.childNodes[5].childNodes[1].innerText;
       

       const price =document.getElementById('price').innerText;

       const currentPrice = Number(price) + Number(productPrice);

       document.getElementById('price').innerText = currentPrice;

       const cartContainer = document.getElementById('card-container');

       const cardDiv = document.createElement('div');
       

       cardDiv.innerHTML = `
          <figure>
              <img src="${productImg}" alt="${productTitle}" class="w-24 h-24 rounded-lg" />
          </figure>
          <div class="card-body">
              <h2 class="card-title">${productTitle}</h2>
              <p class="font-bold">Price: ${productPrice}</p>
          </div>
       `;

       cartContainer.appendChild(cardDiv);


       //quantity
  const quantityElement = document.getElementsByClassName('quantity')[0];
const quantity = quantityElement.innerText;
const currentQuantity = parseInt(quantity) + 1;
quantityElement.innerText = currentQuantity;
    });
}
