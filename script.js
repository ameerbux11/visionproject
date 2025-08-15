
  function toggleSecondBar() {
    document.getElementById("second-bar").classList.toggle("show");
  }

  function toggleSearch() {
    const input = document.getElementById("search-input");
    input.classList.toggle("show");
    if (input.classList.contains("show")) {
      input.focus();
    } else {
      input.value = "";
    }
  }

  function openSidebar() {
    document.getElementById("career-sidebar").classList.add("show");
  }

  function closeSidebar() {
    document.getElementById("career-sidebar").classList.remove("show");
  }

 function toggleSecondBar() {
      document.getElementById("second-bar").classList.toggle("show");
    }

    function toggleSearch() {
      const input = document.getElementById("search-input");
      input.classList.toggle("show");
      if (input.classList.contains("show")) {
        input.focus();
      } else {
        input.value = "";
      }
    }
        function toggleForm(type) {
      const loginForm = document.getElementById("login");
      const signupForm = document.getElementById('signup');

      if (type === 'signup') {
        loginForm.classList.remove('active');
        signupForm.classList.add('active');
      } else {
        signupForm.classList.remove('active');
        loginForm.classList.add('active');
      }
    }
function login() {
    alert("Login functionality to be implemented.");
}

function signup() {
    alert("Sign Up functionality to be implemented.");
}

document.getElementById("get-started").addEventListener("click", function() {
    alert("Get Started functionality to be implemented.");
});
