<?php

include 'config.php';
session_start();
 $admin_username = $_SESSION['admin_username'];

if(!isset($admin_username)){
    header('location:loginAdmin.php');
 }


?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mommy's hero Admin</title>
    
    <link
    href="https://cdn.jsdelivr.net/npm/remixicon@4.3.0/fonts/remixicon.css"
    rel="stylesheet">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Miss+Fajardose&family=Nunito:ital,wght@0,200..1000;1,200..1000&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/admin.css">

    <link rel="icon" type="image/png" href="img/headIcon.png">


</head>
<body>

    <header class="wrapper">
        <div class="flex">
            <a href="admin_Page.php"><img src="img/logo_header.png" alt="Mommy's hero"></a>
            <nav>
                <ul>
                    <li><a href="admin_Page.php">Home</a></li>
                    <li><a href="admin_Products.php">Products</a></li>
                    <li><a href="admin_Orders.php">Orders</a></li>
                    <li><a href="admin_Users.php">Users</a></li>
                    <li><a href="admin_Messages.php">Messages</a></li>
                </ul>
            </nav>
            <div class="icons">
                <div id="user-btn" class="fas fa-user"><i class="ri-user-line"></i></div>
            </div>

            <div class="account-box">
                <p>username : <?php echo $_SESSION['admin_username']; ?></p>
                <a href="logoutAdmin.php" class="logout-btn">Logout</a>
            </div>
        </div>
    </header>


    <!-- admin dashboard section starts  -->

<section class="dashboard">

<h1 class="title">Dashboard</h1>

<div class="box-container">

   <div class="box">
      <?php
         $total_pendings = 0;
         $select_pending = mysqli_query($conn, "SELECT total_price FROM `orders` WHERE payment_status = 'pending'") or die('query failed');
         if(mysqli_num_rows($select_pending) > 0){
            while($fetch_pendings = mysqli_fetch_assoc($select_pending)){
               $total_price = $fetch_pendings['total_price'];
               $total_pendings += $total_price;
            };
         };
      ?>
      <h3><?php echo number_format($total_pendings, 2, '.', ' '); ?> DA</h3>
      <p>Total pendings</p>
   </div>

   <div class="box">
      <?php
         $total_completed = 0;
         $select_completed = mysqli_query($conn, "SELECT total_price FROM `orders` WHERE payment_status = 'completed'") or die('query failed');
         if(mysqli_num_rows($select_completed) > 0){
            while($fetch_completed = mysqli_fetch_assoc($select_completed)){
               $total_price = $fetch_completed['total_price'];
               $total_completed += $total_price;
            };
         };
      ?>
      <h3><?php echo number_format($total_completed, 2, '.', ' '); ?> DA</h3>
      <p>Completed payments</p>
   </div>

   <div class="box">
      <?php 
         $select_orders = mysqli_query($conn, "SELECT * FROM `orders`") or die('query failed');
         $number_of_orders = mysqli_num_rows($select_orders);
      ?>
      <h3><?php echo $number_of_orders; ?></h3>
      <p>Order placed</p>
   </div>

   <div class="box">
      <?php 
         $select_products = mysqli_query($conn, "SELECT * FROM `products`") or die('query failed');
         $number_of_products = mysqli_num_rows($select_products);
      ?>
      <h3><?php echo $number_of_products; ?></h3>
      <p>Products added</p>
   </div>


   <div class="box">
      <?php 
         $select_admins = mysqli_query($conn, "SELECT * FROM `admins`") or die('query failed');
         $number_of_admins = mysqli_num_rows($select_admins);
      ?>
      <h3><?php echo $number_of_admins; ?></h3>
      <p>Admin users</p>
   </div>

   <div class="box">
      <?php 
         $select_account = mysqli_query($conn, "SELECT * FROM `users`") or die('query failed');
         $number_of_account = mysqli_num_rows($select_account);
      ?>
      <h3><?php echo $number_of_account; ?></h3>
      <p>Total accounts</p>
   </div>

   <div class="box">
      <?php 
         $select_messages = mysqli_query($conn, "SELECT * FROM `message`") or die('query failed');
         $number_of_messages = mysqli_num_rows($select_messages);
      ?>
      <h3><?php echo $number_of_messages; ?></h3>
      <p>New messages</p>
   </div>

</div>

</section>

<!-- admin dashboard section ends -->



    <script src="js/admin.js"></script>
</body>
</html>