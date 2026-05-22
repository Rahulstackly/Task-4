< !DOCTYPE html >
    <html lang="en">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>JavaScript Tasks - Rahul</title>

            <style>
                body{
                    font - family: Arial, sans-serif;
                background:#111;
                color:white;
                padding:20px;
    }

                h1{
                    text - align:center;
                color:#00ffcc;
    }

                .box{
                    background:#1e1e1e;
                padding:15px;
                margin-bottom:20px;
                border-radius:10px;
                border:1px solid #333;
    }

                h2{
                    color:#ffd369;
    }

                button{
                    padding:10px 20px;
                border:none;
                border-radius:5px;
                background:#00ffcc;
                cursor:pointer;
                font-weight:bold;
                margin-top:10px;
    }

                button:hover{
                    background:#00c9a7;
    }

                .output{
                    margin - top:10px;
                color:#00ff99;
                font-weight:bold;
    }
            </style>
        </head>
        <body>

            <h1>JavaScript Tasks - Rahul</h1>

            <!-- Task 1 -->
            <div class="box">
                <h2>Task 1 - Smart Attendance Checker</h2>
                <button onclick="attendanceChecker()">Check Attendance</button>
                <div class="output" id="task1"></div>
            </div>

            <!-- Task 2 -->
            <div class="box">
                <h2>Task 2 - Password Strength Checker</h2>
                <button onclick="passwordChecker()">Check Password</button>
                <div class="output" id="task2"></div>
            </div>

            <!-- Task 3 -->
            <div class="box">
                <h2>Task 3 - Second Largest Number</h2>
                <button onclick="secondLargest()">Find Number</button>
                <div class="output" id="task3"></div>
            </div>

            <!-- Task 4 -->
            <div class="box">
                <h2>Task 4 - Bus Seat Booking</h2>
                <button onclick="seatBooking()">Book Seat</button>
                <div class="output" id="task4"></div>
            </div>

            <!-- Task 5 -->
            <div class="box">
                <h2>Task 5 - ATM Withdraw</h2>
                <button onclick="atmWithdraw()">Withdraw</button>
                <div class="output" id="task5"></div>
            </div>

            <!-- Task 6 -->
            <div class="box">
                <h2>Task 6 - Product Search</h2>
                <button onclick="productSearch()">Search Product</button>
                <div class="output" id="task6"></div>
            </div>

            <!-- Task 7 -->
            <div class="box">
                <h2>Task 7 - Voting Eligibility</h2>
                <button onclick="voteCheck()">Check Eligibility</button>
                <div class="output" id="task7"></div>
            </div>

            <!-- Task 8 -->
            <div class="box">
                <h2>Task 8 - Food Order Bill</h2>
                <button onclick="foodBill()">Calculate Bill</button>
                <div class="output" id="task8"></div>
            </div>

            <!-- Task 9 -->
            <div class="box">
                <h2>Task 9 - Reverse Word</h2>
                <button onclick="reverseWord()">Reverse</button>
                <div class="output" id="task9"></div>
            </div>

            <!-- Task 10 -->
            <div class="box">
                <h2>Task 10 - Instagram Like System</h2>
                <button onclick="likeSystem()">Like Post</button>
                <div class="output" id="task10"></div>
            </div>

            <script>

  // Task 1
                function attendanceChecker(){
                    let attendance = 80;
                let feesPaid = true;

    if(attendance >= 75 && feesPaid){
                    document.getElementById("task1").innerHTML = "Allowed for Exam";
    } else {
                    document.getElementById("task1").innerHTML = "Not Allowed";
    }
  }

                // Task 2
                function passwordChecker(){
                    let password = "Abc12345";

                let hasUppercase = /[A-Z]/.test(password);
                let hasNumber = /[0-9]/.test(password);

    if(password.length >= 8 && hasUppercase && hasNumber){
                    document.getElementById("task2").innerHTML = "Strong Password";
    } else {
                    document.getElementById("task2").innerHTML = "Weak Password";
    }
  }

                // Task 3
                function secondLargest(){
                    let numbers = [10,50,80,20,90,70];

                let largest = 0;
                let second = 0;

                for(let i=0; i<numbers.length; i++){

      if(numbers[i] > largest){
                    second = largest;
                largest = numbers[i];
      }
      else if(numbers[i] > second && numbers[i] != largest){
                    second = numbers[i];
      }
    }

                document.getElementById("task3").innerHTML = "Second Largest : " + second;
  }

                // Task 4
                let seats = [1,2,3,4,5,6,7,8,9,10];
                let bookedSeat = 5;

                function seatBooking(){

    if(bookedSeat === 5){
                    document.getElementById("task4").innerHTML = "Seat Already Booked";
    } else {
                    document.getElementById("task4").innerHTML = "Seat Booked Successfully";
    }
  }

                // Task 5
                function withdraw(amount){

                    let balance = 10000;

    if(amount > balance || balance - amount < 1000){
      return "Insufficient Balance";
    } else {
      return "Withdraw Successful";
    }
  }

                function atmWithdraw(){
                    document.getElementById("task5").innerHTML = withdraw(9500);
  }

                // Task 6
                function productSearch(){

                    let products = ["iphone","samsung","realme","oppo"];
                let search = "realme";
                let found = false;

                for(let item of products){

      if(item === search){
                    found = true;
      }
    }

                document.getElementById("task6").innerHTML =
                found ? "Product Found" : "Product Not Found";
  }

                // Task 7
                function voteCheck(){

                    let age = 22;
                let voterId = true;
                let citizenship = "Indian";

    if(age >= 18){

      if(voterId && citizenship === "Indian"){
                    document.getElementById("task7").innerHTML = "Eligible to Vote";
      } else {
                    document.getElementById("task7").innerHTML = "Not Eligible";
      }

    } else {
                    document.getElementById("task7").innerHTML = "Not Eligible";
    }
  }

                // Task 8
                function calculateBill(foodPrice, gst, delivery, discount){

                    let total = foodPrice + gst + delivery - discount;

                return total;
  }

                function foodBill(){

                    let total = calculateBill(400, 40, 30, 20);

                document.getElementById("task8").innerHTML =
                "Total Bill : ₹" + total;
  }

                // Task 9
                function reverseWord(){

                    let word = "javascript";
                let reverse = "";

    for(let i = word.length - 1; i >= 0; i--){
                    reverse += word[i];
    }

                document.getElementById("task9").innerHTML = reverse;
  }

                // Task 10
                let liked = false;
                let totalLikes = 100;

                function likeSystem(){

                    liked = !liked;

                totalLikes = liked ? totalLikes + 1 : totalLikes - 1;

                let message = liked ? "Liked ❤️" : "Like 🤍";

                document.getElementById("task10").innerHTML =
                message + "<br>Total Likes : " + totalLikes;
  }

            </script>

        </body>
    </html>