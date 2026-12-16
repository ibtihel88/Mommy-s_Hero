    const productList = document.querySelector('#products .products');
    const sortSelect = document.querySelector('#sort');

    //Product Filtering
    let category;
    const path = window.location.pathname;
    if (path.includes('clothing.html')) {
        category = "clothing";
    } else if (path.includes('shoses.html')) {
        category = "shoes";
    } else if (path.includes('accessories.html')) {
        category = "accessories";
    }

    let filteredProducts;
    if (category) {
        filteredProducts = products.filter(product => product.category === category);
    } else {
        filteredProducts = products;
    }
    renderProducts(filteredProducts);

    //Product Rendering
    function renderProducts(products) {
        productList.innerHTML = '';
        const fragment = document.createDocumentFragment();

        products.forEach (product => {

            const formattedPrice = new Intl.NumberFormat('fr-DZ').format(product.price) + " DA";

            const productElement = document.createElement('div');
            productElement.classList.add('product');

            productElement.setAttribute('data-product-id', product.id);
            productElement.style.cursor = 'pointer';

            productElement.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${formattedPrice}</p>
                <button class="js-add-to-cart" data-product-id="${product.id}"><i class="ri-shopping-cart-line"></i></button>
            `;
            fragment.appendChild(productElement);
        });

        productList.appendChild(fragment);
    }

    //Sorting Functionality
    if (sortSelect) {
        sortSelect.addEventListener('change', function () {
            const value = this.value;
            let sortedProducts = [...filteredProducts];

            if (value === 'price') {
                sortedProducts.sort((a, b) => a.price - b.price);
            } else if (value === 'dec_price') {
                sortedProducts.sort((a, b) => b.price - a.price);
            } else if (value === 'newness') {
                sortedProducts.reverse();
            }

            renderProducts(sortedProducts);
        });
    }
    
    /*productList.addEventListener('click', (event) => {
        const product = event.target.closest('.product');
        if (product) {
            const productId = product.getAttribute('data-id');
            window.location.href = `product${productId}.html`;
        }
    });*/

    document.querySelectorAll('.product').forEach(product => {
        product.addEventListener('click', (e) => {
            if (!e.target.closest('.js-add-to-cart')) {
                const productId = product.getAttribute('data-product-id');
                window.location.href = `product${productId}.html`;
            }
        });
    });