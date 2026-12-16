<?php

include 'config.php';
session_start();

if(isset($_POST['submit'])){
   $username = mysqli_real_escape_string($conn, $_POST['username']);
   $password = md5($_POST['password']);

   $select_admins = mysqli_query($conn, "SELECT * FROM `admins` WHERE username = '$username' AND password = '$password'") or die('query failed');

   if(mysqli_num_rows($select_admins) > 0){
      $row = mysqli_fetch_assoc($select_admins);
      $_SESSION['admin_username'] = $row['username'];
      $_SESSION['admin_password'] = $row['password'];
      header('location: admin_Page.php');
      exit() ;
   }
   else {
      $message[] = 'Incorrect username or password!';
   }
}

?>

<!DOCTYPE html>
<html lang="en">
<head>
   <meta charset="UTF-8">
   <meta http-equiv="X-UA-Compatible" content="IE=edge">
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   <title>Login Admin</title>

   <link
    href="https://cdn.jsdelivr.net/npm/remixicon@4.3.0/fonts/remixicon.css"
    rel="stylesheet">
   <link href="https://fonts.googleapis.com/css2?family=Miss+Fajardose&family=Nunito:ital,wght@0,200..1000;1,200..1000&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap" rel="stylesheet">
   <link rel="stylesheet" href="css/login.css">

</head>
<body>

<?php
if(isset($message)){
   foreach($message as $message){
      echo '
      <div class="message">
         <span>'.$message.'</span>
         <i class="ri-close-circle-line"></i>
      </div>
      ';
   }
}
?>
   
<div class="form-container">

   <form action="" method="post">
      <h3>Login now</h3>
      <input type="text" name="username" placeholder="Enter your username" required class="box">
      <input type="password" name="password" placeholder="Enter your password" required class="box">
      <input type="submit" name="submit" value="Login now" class="btn">
   </form>

</div>

</body>
</html>