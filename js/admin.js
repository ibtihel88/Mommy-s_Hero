let accountBox = document.querySelector('.account-box');

document.querySelector('#user-btn').onclick = () =>{
   accountBox.classList.toggle('active');
   navbar.classList.remove('active');
}

window.onscroll = () =>{
   accountBox.classList.remove('active');
}

document.querySelector('#close-update').onclick = () => {
   document.querySelector('.edit-product-form').style.display = 'none';
   window.location.href = 'admin_products.php'; // Redirect back to products page
};