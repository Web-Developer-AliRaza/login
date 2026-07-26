function submit() {
    let username = document.getElementById("username");
    let password = document.getElementById("password");

    console.log("Username:-", username.value);
    console.log("Password:-", password.value);

    if (password.value.length < 8) {
        console.log("Your password should be greater than 8 character");
        console.log("Invalid Username or Password")
  }else {
    console.log("Login Successful")
  }
}